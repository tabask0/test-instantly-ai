import React, { useState } from "react";
import {
  Box,
  Modal,
  TextField,
  Button,
  Typography,
  Paper,
  Alert,
  CircularProgress,
  FormControlLabel,
  Switch,
} from "@mui/material";
import { AutoAwesome as AIIcon, Close as CloseIcon } from "@mui/icons-material";

const AIGenerationModal = ({
  open = false,
  onClose = () => {},
  onGenerate = () => {},
  isGenerating = false,
  streamedContent = "",
  useTestEndpoint = false,
  onToggleTestEndpoint = () => {},
}) => {
  const [prompt, setPrompt] = useState("");

  const handleGenerate = () => {
    if (!prompt.trim()) return;
    onGenerate(prompt);
  };

  const handleClose = () => {
    setPrompt("");
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      aria-labelledby="ai-generation-modal"
    >
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 600,
          bgcolor: "background.paper",
          boxShadow: 24,
          borderRadius: 2,
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            p: 3,
            backgroundColor: "#f8f9fa",
            borderBottom: "1px solid #e0e0e0",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <AIIcon sx={{ color: "#007aff" }} />
            <Typography variant="h6" sx={{ color: "#1d1d1f", fontWeight: 600 }}>
              AI Email Generation
            </Typography>
          </Box>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            Describe what email you want to write. Be specific about the
            purpose, recipient, and context. AI will help you write the email
            content.
          </Typography>

          <Box
            sx={{ mb: 3, p: 2, backgroundColor: "#f5f5f5", borderRadius: 1 }}
          >
            <Typography
              variant="body2"
              sx={{ fontStyle: "italic", color: "#666" }}
            >
              • "I want to write a follow-up email about our meeting from last
              week regarding the project timeline"
              <br />
              • "Help me write a sales proposal email for our new software
              solution to the marketing team"
              <br />
              • "I need to write a thank you email to the client after our
              presentation and discuss next steps"
              <br />
              • "Write a follow-up email to check in on the proposal we sent
              last month"
              <br />• "Help me write an email to introduce our new service to
              potential clients in the tech industry"
            </Typography>
          </Box>

          <Box sx={{ mb: 3 }}>
            <FormControlLabel
              control={
                <Switch
                  checked={useTestEndpoint}
                  onChange={onToggleTestEndpoint}
                  color="primary"
                />
              }
              label="Use test endpoint (no OpenAI required)"
            />
            {useTestEndpoint && (
              <Alert severity="info" sx={{ mt: 1 }}>
                Using test endpoint for demonstration purposes
              </Alert>
            )}
          </Box>

          <TextField
            fullWidth
            label="Description"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            multiline
            rows={4}
            placeholder="Describe your email..."
            sx={{ mb: 3 }}
          />

          {isGenerating && (
            <Box sx={{ mb: 3 }}>
              <Alert severity="info" sx={{ mb: 2 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <CircularProgress size={16} />
                  Generating email with AI... Check the compose modal to see the
                  content streaming in real-time.
                </Box>
              </Alert>
            </Box>
          )}

          <Box sx={{ display: "flex", gap: 2, justifyContent: "flex-end" }}>
            <Button
              variant="outlined"
              onClick={handleClose}
              disabled={isGenerating}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={handleGenerate}
              disabled={!prompt.trim() || isGenerating}
              sx={{
                backgroundColor: "#007aff",
                "&:hover": {
                  backgroundColor: "#0056b3",
                },
              }}
            >
              Generate Email
            </Button>
          </Box>
        </Box>
      </Box>
    </Modal>
  );
};

export default AIGenerationModal;
