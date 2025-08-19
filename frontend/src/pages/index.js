import React, { useState, useEffect, useCallback } from "react";
import { Box } from "@mui/material";

import Layout from "../components/Layout";
import Sidebar from "../components/Sidebar";
import EmailViewer from "../components/EmailViewer";
import ComposeModal from "../components/ComposeModal";
import AIGenerationModal from "../components/AIGenerationModal";

import emailService from "../api/emailService";

export default function Home() {
  const [emails, setEmails] = useState([]);
  const [selectedEmail, setSelectedEmail] = useState(null);
  const [composeOpen, setComposeOpen] = useState(false);
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [streamedContent, setStreamedContent] = useState("");
  const [useTestEndpoint, setUseTestEndpoint] = useState(false);
  const [composeForm, setComposeForm] = useState({
    to: "",
    cc: "",
    bcc: "",
    subject: "",
    body: "",
  });

  useEffect(() => {
    fetchEmails();
  }, []);

  const fetchEmails = useCallback(async () => {
    try {
      const emailsData = await emailService.getEmails();
      setEmails(emailsData);
    } catch (error) {
      console.error("Error fetching emails:", error);
    }
  }, []);

  const handleComposeSubmit = async (formData) => {
    try {
      const newEmail = await emailService.createEmail(formData);
      setEmails([newEmail, ...emails]);
      setComposeOpen(false);

      setComposeForm((prev) => ({
        ...prev,
        subject: "",
        body: "",
      }));
    } catch (error) {
      console.error("Error creating email:", error);
      alert("Error creating email: " + error.message);
    }
  };

  const handleAIGenerate = async (prompt) => {
    setIsGenerating(true);
    setStreamedContent("");

    try {
      console.log("Starting AI generation with prompt:", prompt);

      let streamedSubject = "";
      let streamedBody = "";
      let fullStreamContent = "";

      const onStreamChunk = (chunk) => {
        setStreamedContent((prev) => prev + chunk);
        fullStreamContent += chunk;

        try {
          if (
            fullStreamContent.includes('"subject"') &&
            fullStreamContent.includes(":")
          ) {
            const subjectMatch = fullStreamContent.match(
              /"subject"\s*:\s*"([^"]*)/
            );
            if (subjectMatch && subjectMatch[1] !== streamedSubject) {
              streamedSubject = subjectMatch[1];
              setComposeForm((prev) => ({
                ...prev,
                subject: streamedSubject,
              }));
            }
          }

          if (
            fullStreamContent.includes('"body"') &&
            fullStreamContent.includes(":")
          ) {
            const bodyMatch = fullStreamContent.match(/"body"\s*:\s*"([^"]*)/);
            if (bodyMatch && bodyMatch[1] !== streamedBody) {
              streamedBody = bodyMatch[1];
              setComposeForm((prev) => ({
                ...prev,
                body: streamedBody.replace(/\\n/g, "\n"),
              }));
            }
          }
        } catch (e) {}
      };

      const result = await emailService.generateEmailWithAI(
        prompt,
        useTestEndpoint,
        onStreamChunk
      );

      console.log("AI generation result:", result);

      // Always try to use parsedContent first (most reliable)
      if (
        result.parsedContent &&
        result.parsedContent.subject &&
        result.parsedContent.body
      ) {
        console.log("Using parsed content:", result.parsedContent);
        setComposeForm((prev) => ({
          ...prev,
          subject: result.parsedContent.subject,
          body: result.parsedContent.body,
        }));
      } else if (result.fullResponse) {
        // Fallback: try to parse the full response as JSON
        try {
          const parsed = JSON.parse(result.fullResponse);
          console.log("Parsed full response:", parsed);
          if (parsed.subject && parsed.body) {
            setComposeForm((prev) => ({
              ...prev,
              subject: parsed.subject,
              body: parsed.body,
            }));
          } else {
            // If JSON parsing succeeds but fields are missing, use as body only
            console.log(
              "JSON parsed but missing fields, using as body:",
              result.fullResponse
            );
            setComposeForm((prev) => ({
              ...prev,
              body: result.fullResponse,
            }));
          }
        } catch (e) {
          // If JSON parsing fails, use the full response as body
          console.log(
            "JSON parsing failed, using full response as body:",
            result.fullResponse
          );
          setComposeForm((prev) => ({
            ...prev,
            body: result.fullResponse,
          }));
        }
      }

      console.log("Updated composeForm:", composeForm);

      setAiModalOpen(false);
    } catch (error) {
      console.error("Error generating email:", error);
      alert("Error generating email: " + error.message);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleEmailSelect = (email) => {
    setSelectedEmail(email);
  };

  const handleComposeClick = () => {
    setComposeForm((prev) => ({
      ...prev,
      subject: prev.subject || "",
      body: prev.body || "",
    }));
    setComposeOpen(true);
  };

  const handleReply = (email) => {
    setComposeForm((prev) => ({
      ...prev,
      to: email.to || prev.to,
      cc: prev.cc,
      bcc: prev.bcc,
      subject: `Re: ${email.subject || "No Subject"}`,
      body: `\n\n--- Original Message ---\nFrom: ${
        email.from || "Unknown"
      }\nDate: ${new Date(email.created_at).toLocaleString()}\n\n${
        email.body || ""
      }`,
    }));
    setComposeOpen(true);
  };

  const handleForward = (email) => {
    setComposeForm((prev) => ({
      ...prev,
      to: prev.to,
      cc: prev.cc,
      bcc: prev.bcc,
      subject: `Fwd: ${email.subject || "No Subject"}`,
      body: `\n\n--- Forwarded Message ---\nFrom: ${
        email.from || "Unknown"
      }\nDate: ${new Date(email.created_at).toLocaleString()}\nTo: ${
        email.body || ""
      }`,
    }));
    setComposeOpen(true);
  };

  const handleDelete = (emailId) => {
    console.log("Delete email:", emailId);
  };

  const handleArchive = (emailId) => {
    console.log("Archive email:", emailId);
  };

  const handleToggleStar = (emailId) => {
    console.log("Toggle star for email:", emailId);
  };

  return (
    <Layout>
      <Box sx={{ display: "flex", height: "100%" }}>
        <Sidebar
          emails={emails || []}
          drafts={[]}
          selectedEmail={selectedEmail}
          onEmailSelect={handleEmailSelect}
          onDraftSelect={() => {}}
          onDeleteDraft={() => {}}
          onComposeClick={handleComposeClick}
        />

        <Box sx={{ flexGrow: 1, overflow: "hidden" }}>
          <EmailViewer
            email={selectedEmail}
            onReply={handleReply}
            onForward={handleForward}
            onDelete={handleDelete}
            onArchive={handleArchive}
            onToggleStar={handleToggleStar}
          />
        </Box>
      </Box>

      <ComposeModal
        key={`compose-${JSON.stringify(composeForm)}`}
        open={composeOpen}
        onClose={() => {
          setComposeOpen(false);
          setComposeForm({
            to: "",
            cc: "",
            bcc: "",
            subject: "",
            body: "",
          });
        }}
        onSubmit={handleComposeSubmit}
        onSaveDraft={() => {}}
        onAIGenerate={() => setAiModalOpen(true)}
        initialData={composeForm || {}}
        isGenerating={isGenerating}
      />

      <AIGenerationModal
        open={aiModalOpen}
        onClose={() => {
          setAiModalOpen(false);
          setStreamedContent("");
          setIsGenerating(false);
        }}
        onGenerate={handleAIGenerate}
        isGenerating={isGenerating}
        streamedContent={streamedContent || ""}
        useTestEndpoint={useTestEndpoint}
        onToggleTestEndpoint={setUseTestEndpoint}
      />
    </Layout>
  );
}
