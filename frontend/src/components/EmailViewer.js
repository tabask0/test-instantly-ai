import React from "react";
import {
  Box,
  Paper,
  Typography,
  Chip,
  Divider,
  IconButton,
  Tooltip,
} from "@mui/material";
import {
  Reply as ReplyIcon,
  Forward as ForwardIcon,
  Delete as DeleteIcon,
  Archive as ArchiveIcon,
  Star as StarIcon,
  StarBorder as StarBorderIcon,
} from "@mui/icons-material";

const EmailViewer = ({
  email,
  onReply,
  onForward,
  onDelete,
  onArchive,
  onToggleStar,
}) => {
  if (!email) {
    return (
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
          backgroundColor: "#fafafa",
        }}
      >
        <Box sx={{ textAlign: "center" }}>
          <Typography variant="h6" color="text.secondary" gutterBottom>
            Select an email from the sidebar
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Choose an email to read its content
          </Typography>
        </Box>
      </Box>
    );
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      return "Yesterday";
    } else if (diffDays < 7) {
      return date.toLocaleDateString("en-US", { weekday: "long" });
    } else {
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: date.getFullYear() !== now.getFullYear() ? "numeric" : undefined,
      });
    }
  };

  return (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <Paper
        elevation={0}
        sx={{
          p: 3,
          borderBottom: "1px solid #e0e0e0",
          backgroundColor: "#ffffff",
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            mb: 2,
          }}
        >
          <Typography variant="h5" sx={{ fontWeight: 600, color: "#1d1d1f" }}>
            {email.subject || "No Subject"}
          </Typography>

          <Box sx={{ display: "flex", gap: 1 }}>
            <Tooltip title="Star">
              <IconButton size="small" onClick={() => onToggleStar(email.id)}>
                {email.isStarred ? (
                  <StarIcon sx={{ color: "#ffd700" }} />
                ) : (
                  <StarBorderIcon />
                )}
              </IconButton>
            </Tooltip>
            <Tooltip title="Reply">
              <IconButton size="small" onClick={() => onReply(email)}>
                <ReplyIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Forward">
              <IconButton size="small" onClick={() => onForward(email)}>
                <ForwardIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Archive">
              <IconButton size="small" onClick={() => onArchive(email.id)}>
                <ArchiveIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Delete">
              <IconButton size="small" onClick={() => onDelete(email.id)}>
                <DeleteIcon />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Typography variant="body2" sx={{ color: "#666", minWidth: 60 }}>
              <strong>From:</strong>
            </Typography>
            <Typography variant="body2" sx={{ color: "#1d1d1f" }}>
              {email.from || "Unknown Sender"}
            </Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Typography variant="body2" sx={{ color: "#666", minWidth: 60 }}>
              <strong>To:</strong>
            </Typography>
            <Typography variant="body2" sx={{ color: "#1d1d1f" }}>
              {email.to}
            </Typography>
          </Box>

          {email.cc && (
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Typography variant="body2" sx={{ color: "#666", minWidth: 60 }}>
                <strong>CC:</strong>
              </Typography>
              <Typography variant="body2" sx={{ color: "#1d1d1f" }}>
                {email.cc}
              </Typography>
            </Box>
          )}

          {email.bcc && (
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Typography variant="body2" sx={{ color: "#666", minWidth: 60 }}>
                <strong>BCC:</strong>
              </Typography>
              <Typography variant="body2" sx={{ color: "#1d1d1f" }}>
                {email.bcc}
              </Typography>
            </Box>
          )}

          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Typography variant="body2" sx={{ color: "#666", minWidth: 60 }}>
              <strong>Date:</strong>
            </Typography>
            <Typography variant="body2" sx={{ color: "#1d1d1f" }}>
              {formatDate(email.created_at)}
            </Typography>
          </Box>
        </Box>
      </Paper>

      <Box sx={{ flexGrow: 1, p: 3, overflow: "auto" }}>
        <Typography
          variant="body1"
          sx={{
            lineHeight: 1.6,
            color: "#1d1d1f",
            whiteSpace: "pre-wrap",
          }}
        >
          {email.body || "No content available"}
        </Typography>
      </Box>
    </Box>
  );
};

export default EmailViewer;
