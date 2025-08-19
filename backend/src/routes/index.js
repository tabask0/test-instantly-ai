import OpenAI from "openai";
import knex from "../db/index.js";
import dotenv from "dotenv";

const openai = new OpenAI({
  apiKey: dotenv.config().parsed.OPENAI_API_KEY,
});

export default async function routes(fastify, options) {
  fastify.get("/ping", async (request, reply) => {
    return "pong\n";
  });

  fastify.get("/api/emails", async (request, reply) => {
    try {
      const emails = await knex("emails").orderBy("created_at", "desc");
      return { emails };
    } catch (error) {
      reply.code(500).send({ error: error.message });
    }
  });

  fastify.get("/api/emails/:id", async (request, reply) => {
    try {
      const { id } = request.params;
      const email = await knex("emails").where({ id }).first();
      if (!email) {
        return reply.code(404).send({ error: "Email not found" });
      }
      return { email };
    } catch (error) {
      reply.code(500).send({ error: error.message });
    }
  });

  fastify.post("/api/emails", async (request, reply) => {
    try {
      const { to, cc, bcc, subject, body } = request.body;
      const [email] = await knex("emails")
        .insert({
          to,
          cc,
          bcc,
          subject,
          body,
          created_at: new Date().toISOString(),
        })
        .returning("*");
      return { email };
    } catch (error) {
      reply.code(500).send({ error: error.message });
    }
  });

  fastify.get("/api/emails/test-stream", async (request, reply) => {
    try {
      reply.raw.writeHead(200, {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "Cache-Control",
      });

      const testResponse = {
        subject: "Follow-up on Project Discussion",
        body: "Dear Team,\n\nThank you for the productive meeting yesterday. I appreciate your insights on the project timeline and look forward to our next steps.\n\nBest regards,\n[Your Name]",
      };

      reply.raw.write(
        `data: ${JSON.stringify({
          content: "Using Test Assistant to help you write your email...\n\n",
          done: false,
          assistantType: "test",
        })}\n\n`
      );

      const fullText = JSON.stringify(testResponse);
      const words = fullText.split(/(?<=[}\s,])/);

      for (let i = 0; i < words.length; i++) {
        const word = words[i];
        if (word.trim()) {
          reply.raw.write(
            `data: ${JSON.stringify({ content: word, done: false })}\n\n`
          );
          await new Promise((resolve) => setTimeout(resolve, 60));
        }
      }

      reply.raw.write(
        `data: ${JSON.stringify({
          content: "",
          done: true,
          fullResponse: fullText,
          parsedContent: {
            subject: testResponse.subject,
            body: testResponse.body,
          },
          assistantType: "test",
        })}\n\n`
      );
      reply.raw.end();
    } catch (error) {
      console.error("Error in test stream:", error);
      if (!reply.sent) {
        reply.code(500).send({ error: error.message });
      } else {
        reply.raw.write(
          `data: ${JSON.stringify({ error: error.message, done: true })}\n\n`
        );
        reply.raw.end();
      }
    }
  });

  fastify.post("/api/emails/generate", async (request, reply) => {
    try {
      const { prompt } = request.body;

      if (!prompt) {
        return reply.code(400).send({ error: "Prompt is required" });
      }

      reply.raw.writeHead(200, {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "Cache-Control",
      });

      const routerPrompt = `Analyze this email writing request and classify it into one of these categories:

1. "sales" - for sales emails, business proposals, marketing content, product introductions, service offerings, business development, partnerships, or any commercial/business opportunity emails that the user wants to write

2. "followup" - for follow-up emails, checking in, reminders, meeting follow-ups, status updates, thank you notes, or any non-sales communication that the user wants to write to maintain relationships

Email writing request: "${prompt}"

Consider the context and intent. If the user wants to write about selling something, offering services, business opportunities, or commercial purposes, classify as "sales". If the user wants to write about following up, checking in, maintaining relationships, or non-commercial communication, classify as "followup".

The user is asking for help to write THEIR email to someone else, not asking you to respond to them.

Respond with only the category (sales or followup):`;

      try {
        const routerResponse = await openai.chat.completions.create({
          model: "gpt-3.5-turbo",
          messages: [{ role: "user", content: routerPrompt }],
          max_tokens: 10,
          temperature: 0.1,
        });

        const category = routerResponse.choices[0].message.content
          .trim()
          .toLowerCase();

        const assistantType =
          category === "sales" ? "Sales Assistant" : "Follow-up Assistant";
        reply.raw.write(
          `data: ${JSON.stringify({
            content: `Using ${assistantType} to help you write your email...\n\n`,
            done: false,
            assistantType: category,
          })}\n\n`
        );

        const systemPrompts = {
          sales: `You are a professional sales email specialist. Help the user write a compelling and relevant sales email based on their request.
          
          Requirements:
          - Keep the email concise but impactful (under 40 words total)
          - Start with a professional greeting: "Dear [Name]," or "Hello [Name],"
          - Make the subject line compelling and relevant to the request
          - Write a clear, persuasive message that addresses the user's specific request
          - Include a call-to-action or next step
          - End with a professional closing: "Best regards," "Sincerely," or "Thank you,"
          - Be persuasive but not pushy, professional but warm
          
          Important: You are helping the user write THEIR email. Write the email content as if you are the user writing to someone else, not responding to the user.
          
          Format your response as valid JSON with "subject" and "body" fields.`,

          followup: `You are a professional follow-up email specialist. Help the user write a relevant and effective follow-up email based on their request.
          
          Requirements:
          - Keep the email concise but meaningful (under 40 words total)
          - Start with a professional greeting: "Dear [Name]," or "Hello [Name],"
          - Make the subject line clear and relevant to the request
          - Write a message that directly addresses what the user wants to follow up on
          - Be polite, professional, and helpful
          - Include a clear purpose or next step
          - End with a professional closing: "Best regards," "Sincerely," or "Thank you,"
          
          Important: You are helping the user write THEIR email. Write the email content as if you are the user writing to someone else, not responding to the user.
          
          Format your response as valid JSON with "subject" and "body" fields.`,
        };

        const systemPrompt = systemPrompts[category] || systemPrompts.followup;

        const stream = await openai.chat.completions.create({
          model: "gpt-3.5-turbo",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: prompt },
          ],
          stream: true,
          temperature: 0.7,
        });

        let fullResponse = "";
        let currentChunk = "";

        for await (const chunk of stream) {
          const content = chunk.choices[0]?.delta?.content || "";
          if (content) {
            currentChunk += content;
            fullResponse += content;

            if (
              content.includes(" ") ||
              content.includes("\n") ||
              content.includes(".") ||
              content.includes("!") ||
              content.includes("?") ||
              content.includes(",") ||
              content.includes(":") ||
              content.includes('"') ||
              currentChunk.length >= 2
            ) {
              reply.raw.write(
                `data: ${JSON.stringify({
                  content: currentChunk,
                  done: false,
                })}\n\n`
              );
              currentChunk = "";

              await new Promise((resolve) => setTimeout(resolve, 30));
            }
          }
        }

        if (currentChunk) {
          reply.raw.write(
            `data: ${JSON.stringify({
              content: currentChunk,
              done: false,
            })}\n\n`
          );
        }

        try {
          const parsedResponse = JSON.parse(fullResponse);
          reply.raw.write(
            `data: ${JSON.stringify({
              content: "",
              done: true,
              fullResponse: fullResponse,
              parsedContent: {
                subject: parsedResponse.subject || "",
                body: parsedResponse.body || "",
              },
              assistantType: category,
            })}\n\n`
          );
        } catch (parseError) {
          reply.raw.write(
            `data: ${JSON.stringify({
              content: "",
              done: true,
              fullResponse: fullResponse,
              parsedContent: {
                subject: "",
                body: fullResponse,
              },
              assistantType: category,
            })}\n\n`
          );
        }

        reply.raw.end();
      } catch (openaiError) {
        console.error("OpenAI API error:", openaiError);
        reply.raw.write(
          `data: ${JSON.stringify({
            error: openaiError.message,
            done: true,
          })}\n\n`
        );
        reply.raw.end();
      }
    } catch (error) {
      console.error("Error in email generation:", error);
      if (!reply.sent) {
        reply.code(500).send({ error: error.message });
      } else {
        reply.raw.write(
          `data: ${JSON.stringify({ error: error.message, done: true })}\n\n`
        );
        reply.raw.end();
      }
    }
  });
}
