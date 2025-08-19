const API_BASE_URL = "http://localhost:3001";

export const emailService = {
  async getEmails() {
    try {
      const response = await fetch(`${API_BASE_URL}/api/emails`);
      if (!response.ok) {
        throw new Error("Failed to fetch emails");
      }
      const data = await response.json();
      return data.emails || [];
    } catch (error) {
      console.error("Error fetching emails:", error);
      throw error;
    }
  },

  async getEmail(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/api/emails/${id}`);
      if (!response.ok) {
        throw new Error("Failed to fetch email");
      }
      const data = await response.json();
      return data.email;
    } catch (error) {
      console.error("Error fetching email:", error);
      throw error;
    }
  },

  async createEmail(emailData) {
    try {
      const response = await fetch(`${API_BASE_URL}/api/emails`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(emailData),
      });

      if (!response.ok) {
        throw new Error("Failed to create email");
      }

      const data = await response.json();
      return data.email;
    } catch (error) {
      console.error("Error creating email:", error);
      throw error;
    }
  },

  generateEmailWithAI(prompt, useTestEndpoint = false, onStreamChunk = null) {
    return new Promise((resolve, reject) => {
      if (useTestEndpoint) {
        const eventSource = new EventSource(
          `${API_BASE_URL}/api/emails/test-stream`
        );

        let fullResponse = "";
        let streamedContent = "";

        eventSource.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);

            if (data.error) {
              eventSource.close();
              reject(new Error(data.error));
              return;
            }

            if (data.done) {
              eventSource.close();
              resolve({
                fullResponse: data.fullResponse,
                streamedContent: streamedContent,
                parsedContent: data.parsedContent || null,
                assistantType: data.assistantType || "test",
              });
              return;
            }

            if (data.content) {
              streamedContent += data.content;
              fullResponse += data.content;

              if (onStreamChunk) {
                onStreamChunk(data.content);
              }
            }
          } catch (e) {
            console.error("Error parsing stream data:", e);
          }
        };

        eventSource.onerror = (error) => {
          console.error("EventSource error:", error);
          eventSource.close();
          reject(new Error("Connection error"));
        };

        setTimeout(() => {
          eventSource.close();
          reject(new Error("Request timeout"));
        }, 30000);
      } else {
        fetch(`${API_BASE_URL}/api/emails/generate`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ prompt }),
        })
          .then((response) => {
            if (!response.ok) {
              throw new Error("Failed to generate email");
            }

            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let buffer = "";
            let fullResponse = "";
            let streamedContent = "";

            function readStream() {
              return reader.read().then(({ done, value }) => {
                if (done) {
                  resolve({
                    fullResponse: fullResponse,
                    streamedContent: streamedContent,
                    parsedContent: null,
                    assistantType: null,
                  });
                  return;
                }

                buffer += decoder.decode(value, { stream: true });
                const lines = buffer.split("\n");
                buffer = lines.pop() || "";

                for (const line of lines) {
                  if (line.startsWith("data: ")) {
                    try {
                      const data = JSON.parse(line.slice(6));
                      if (data.error) {
                        throw new Error(data.error);
                      }
                      if (data.done) {
                        resolve({
                          fullResponse: data.fullResponse,
                          streamedContent: streamedContent,
                          parsedContent: data.parsedContent || null,
                          assistantType: data.assistantType || null,
                        });
                        return;
                      }
                      if (data.content) {
                        streamedContent += data.content;
                        fullResponse += data.content;

                        if (onStreamChunk) {
                          onStreamChunk(data.content);
                        }
                      }
                    } catch (e) {
                      console.error("Error parsing stream data:", e);
                    }
                  }
                }

                return readStream();
              });
            }

            return readStream();
          })
          .catch((error) => {
            reject(error);
          });
      }
    });
  },
};

export default emailService;
