import React, { useState, useEffect } from "react";
import {
  Box,
  Modal,
  TextField,
  Button,
  IconButton,
  Typography,
  Tooltip,
  CircularProgress,
} from "@mui/material";
import {
  Close as CloseIcon,
  Send as SendIcon,
  AutoAwesome as AIIcon,
} from "@mui/icons-material";

const ComposeModal = ({
  open = false,
  onClose = () => {},
  onSubmit = () => {},
  onAIGenerate = () => {},
  initialData = {},
  isGenerating = false,
}) => {
  const [formData, setFormData] = useState({
    to: initialData?.to || "",
    cc: initialData?.cc || "",
    bcc: initialData?.bcc || "",
    subject: initialData?.subject || "",
    body: initialData?.body || "",
  });
  const [showConfirmClose, setShowConfirmClose] = useState(false);

  useEffect(() => {
    if (initialData && typeof initialData === "object") {
      console.log("ComposeModal: initialData changed:", initialData);
      setFormData((prev) => ({
        ...prev,
        to: initialData.to !== undefined ? initialData.to : prev.to,
        cc: initialData.cc !== undefined ? initialData.cc : prev.cc,
        bcc: initialData.bcc !== undefined ? initialData.bcc : prev.bcc,
        subject:
          initialData.subject !== undefined
            ? initialData.subject
            : prev.subject,
        body: initialData.body !== undefined ? initialData.body : prev.body,
      }));
    }
  }, [initialData]);

  useEffect(() => {
    if (open && initialData && typeof initialData === "object") {
      console.log(
        "ComposeModal: Modal opened, setting form data:",
        initialData
      );
      setFormData((prev) => ({
        ...prev,
        to: initialData.to !== undefined ? initialData.to : prev.to,
        cc: initialData.cc !== undefined ? initialData.cc : prev.cc,
        bcc: initialData.bcc !== undefined ? initialData.bcc : prev.bcc,
        subject:
          initialData.subject !== undefined
            ? initialData.subject
            : prev.subject,
        body: initialData.body !== undefined ? initialData.body : prev.body,
      }));
    }
  }, [open, initialData]);

  const handleChange = (field) => (event) => {
    setFormData((prev) => ({
      ...prev,
      [field]: event.target.value,
    }));
  };

  const handleSubmit = () => {
    if (!formData.to || !formData.subject) {
      alert('Please fill in at least the "To" and "Subject" fields');
      return;
    }
    onSubmit(formData);
  };

  const hasUnsavedChanges = () => {
    return (
      formData.to ||
      formData.cc ||
      formData.bcc ||
      formData.subject ||
      formData.body
    );
  };

  const handleClose = () => {
    if (hasUnsavedChanges()) {
      setShowConfirmClose(true);
    } else {
      onClose();
    }
  };

  const handleConfirmClose = () => {
    setShowConfirmClose(false);
    setFormData({
      to: "",
      cc: "",
      bcc: "",
      subject: "",
      body: "",
    });
    onClose();
  };

  const handleCancelClose = () => {
    setShowConfirmClose(false);
  };

  return (
    <>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="compose-email-modal"
      >
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 700,
            maxHeight: "90vh",
            bgcolor: "background.paper",
            boxShadow: 24,
            borderRadius: 2,
            overflow: "auto",
          }}
        >
          <Box
            sx={{
              p: 2,
              backgroundColor: "#f8f9fa",
              borderBottom: "1px solid #e0e0e0",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography variant="h6" sx={{ color: "#1d1d1f", fontWeight: 600 }}>
              New Mail
            </Typography>
            <IconButton onClick={handleClose} size="small">
              <CloseIcon />
            </IconButton>
          </Box>

          <Box sx={{ p: 3 }}>
            <TextField
              fullWidth
              label="To"
              value={formData.to}
              onChange={handleChange("to")}
              sx={{ mb: 2 }}
              placeholder="recipient@example.com"
            />

            <TextField
              fullWidth
              label="CC"
              value={formData.cc}
              onChange={handleChange("cc")}
              sx={{ mb: 2 }}
              placeholder="cc@example.com (optional)"
            />

            <TextField
              fullWidth
              label="BCC"
              value={formData.bcc}
              onChange={handleChange("bcc")}
              sx={{ mb: 2 }}
              placeholder="bcc@example.com (optional)"
            />

            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
              <TextField
                fullWidth
                label={isGenerating ? "Subject (AI streaming...)" : "Subject"}
                value={formData.subject}
                onChange={handleChange("subject")}
                placeholder={
                  isGenerating
                    ? "AI is writing the subject..."
                    : "Enter subject..."
                }
                sx={{
                  "& .MuiInputBase-root": {
                    backgroundColor: isGenerating ? "#f8f9fa" : "inherit",
                    transition: "background-color 0.3s ease",
                  },
                }}
                InputProps={{
                  endAdornment: isGenerating && (
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mr: 1,
                      }}
                    >
                      <CircularProgress size={16} />
                      <Typography variant="caption" sx={{ color: "#007aff" }}>
                        AI
                      </Typography>
                    </Box>
                  ),
                }}
              />
              <Tooltip title="Generate with AI">
                <Button
                  variant="outlined"
                  startIcon={<AIIcon />}
                  onClick={onAIGenerate}
                  disabled={isGenerating}
                  sx={{
                    minWidth: "auto",
                    px: 2,
                    borderColor: "#007aff",
                    color: "#007aff",
                    "&:hover": {
                      borderColor: "#0056b3",
                      backgroundColor: "rgba(0, 122, 255, 0.04)",
                    },
                  }}
                >
                  AI ✨
                </Button>
              </Tooltip>
            </Box>

            <TextField
              fullWidth
              label={isGenerating ? "Message (AI streaming...)" : "Message"}
              multiline
              rows={12}
              value={formData.body}
              onChange={handleChange("body")}
              sx={{
                mb: 3,
                "& .MuiInputBase-root": {
                  backgroundColor: isGenerating ? "#f8f9fa" : "inherit",
                  transition: "background-color 0.3s ease",
                },
              }}
              placeholder={
                isGenerating
                  ? "AI is writing your email..."
                  : "Type your message here..."
              }
              InputProps={{
                endAdornment: isGenerating && (
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 1,
                      mr: 1,
                      mt: 1,
                    }}
                  >
                    <CircularProgress size={16} />
                    <Typography variant="caption" sx={{ color: "#007aff" }}>
                      AI writing...
                    </Typography>
                  </Box>
                ),
              }}
            />

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                pt: 2,
                borderTop: "1px solid #e0e0e0",
              }}
            >
              <Box sx={{ display: "flex", gap: 1 }}></Box>

              <Box sx={{ display: "flex", gap: 2 }}>
                <Button variant="outlined" onClick={handleClose}>
                  Cancel
                </Button>
                <Button
                  variant="contained"
                  startIcon={<SendIcon />}
                  onClick={handleSubmit}
                  disabled={!formData.to || !formData.subject}
                  sx={{
                    backgroundColor: "#007aff",
                    "&:hover": {
                      backgroundColor: "#0056b3",
                    },
                  }}
                >
                  Send
                </Button>
              </Box>
            </Box>
          </Box>
        </Box>
      </Modal>

      <Modal
        open={showConfirmClose}
        onClose={handleCancelClose}
        aria-labelledby="confirm-close-modal"
      >
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 400,
            bgcolor: "background.paper",
            boxShadow: 24,
            borderRadius: 2,
            p: 3,
          }}
        >
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
            Unsaved Changes
          </Typography>
          <Typography variant="body1" sx={{ mb: 3, color: "text.secondary" }}>
            You have unsaved changes. Are you sure you want to close without
            saving?
          </Typography>
          <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2 }}>
            <Button variant="outlined" onClick={handleCancelClose}>
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={handleConfirmClose}
              sx={{
                backgroundColor: "#dc3545",
                "&:hover": {
                  backgroundColor: "#c82333",
                },
              }}
            >
              Close Anyway
            </Button>
          </Box>
        </Box>
      </Modal>
    </>
  );
};

export default ComposeModal;
