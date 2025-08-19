import React from "react";
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Typography,
  Divider,
  IconButton,
  Tooltip,
} from "@mui/material";
import {
  Mail as MailIcon,
  Inbox as InboxIcon,
  Send as SendIcon,
  Drafts as DraftsIcon,
  Archive as ArchiveIcon,
  Delete as DeleteIcon,
} from "@mui/icons-material";

const drawerWidth = 320;

const Sidebar = ({ emails, selectedEmail, onEmailSelect, onComposeClick }) => {
  const getEmailIcon = (email) => {
    if (email.subject?.toLowerCase().includes("draft")) return <DraftsIcon />;
    if (email.subject?.toLowerCase().includes("sent")) return <SendIcon />;
    return <MailIcon />;
  };

  const getEmailStatus = (email) => {
    return {
      isRead: Math.random() > 0.3,
      isStarred: Math.random() > 0.7,
      isImportant: Math.random() > 0.8,
    };
  };

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
          backgroundColor: "#f8f9fa",
          borderRight: "1px solid #e0e0e0",
        },
      }}
    >
      <Box
        sx={{
          p: 2,
          backgroundColor: "#ffffff",
          borderBottom: "1px solid #e0e0e0",
          display: "flex",
          alignItems: "center",
          gap: 1,
        }}
      >
        <MailIcon sx={{ color: "#007aff" }} />
        <Typography variant="h6" sx={{ color: "#1d1d1f", fontWeight: 600 }}>
          Mail
        </Typography>
      </Box>

      <Box sx={{ p: 1 }}>
        <List dense>
          <ListItem disablePadding>
            <ListItemButton sx={{ borderRadius: 1, mb: 0.5 }}>
              <InboxIcon sx={{ mr: 2, color: "#007aff" }} />
              <ListItemText
                primary="Inbox"
                primaryTypographyProps={{ fontSize: "0.9rem", fontWeight: 500 }}
              />
              <Typography variant="caption" sx={{ color: "#666" }}>
                {emails.length}
              </Typography>
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding>
            <ListItemButton sx={{ borderRadius: 1, mb: 0.5 }}>
              <SendIcon sx={{ mr: 2, color: "#666" }} />
              <ListItemText
                primary="Sent"
                primaryTypographyProps={{ fontSize: "0.9rem", fontWeight: 500 }}
              />
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding>
            <ListItemButton sx={{ borderRadius: 1, mb: 0.5 }}>
              <DraftsIcon sx={{ mr: 2, color: "#666" }} />
              <ListItemText
                primary="Drafts"
                primaryTypographyProps={{ fontSize: "0.9rem", fontWeight: 500 }}
              />
            </ListItemButton>
          </ListItem>
        </List>
      </Box>

      <Divider />

      <Box sx={{ flexGrow: 1, overflow: "auto" }}>
        <Box sx={{ p: 1 }}>
          <Typography
            variant="caption"
            sx={{ px: 2, color: "#666", fontWeight: 500 }}
          >
            RECENT EMAILS
          </Typography>
        </Box>

        <List dense>
          {emails.map((email) => {
            const status = getEmailStatus(email);
            return (
              <ListItem key={email.id} disablePadding>
                <ListItemButton
                  selected={selectedEmail?.id === email.id}
                  onClick={() => onEmailSelect(email)}
                  sx={{
                    borderRadius: 1,
                    mx: 0.5,
                    mb: 0.5,
                    backgroundColor:
                      selectedEmail?.id === email.id
                        ? "#e3f2fd"
                        : "transparent",
                    "&:hover": {
                      backgroundColor:
                        selectedEmail?.id === email.id ? "#e3f2fd" : "#f5f5f5",
                    },
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      width: "100%",
                    }}
                  >
                    {getEmailIcon(email)}
                    <Box sx={{ ml: 1, flexGrow: 1, minWidth: 0 }}>
                      <ListItemText
                        primary={
                          <Typography
                            variant="body2"
                            sx={{
                              fontWeight: "normal",
                              color: "#1d1d1f",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {email.subject || "No Subject"}
                          </Typography>
                        }
                        secondary={
                          <Typography
                            variant="caption"
                            sx={{
                              color: "#666",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {email.to} •{" "}
                            {new Date(email.created_at).toLocaleDateString()}
                          </Typography>
                        }
                      />
                    </Box>
                  </Box>
                </ListItemButton>
              </ListItem>
            );
          })}

          {emails.length === 0 && (
            <ListItem>
              <ListItemText
                secondary={
                  <Typography
                    variant="body2"
                    sx={{ color: "#999", textAlign: "center", py: 2 }}
                  >
                    No emails yet
                  </Typography>
                }
              />
            </ListItem>
          )}
        </List>
      </Box>

      <Box sx={{ p: 2, borderTop: "1px solid #e0e0e0" }}>
        <Tooltip title="Compose new email" placement="top">
          <IconButton
            onClick={onComposeClick}
            sx={{
              color: "#007aff",
              "&:hover": {
                backgroundColor: "#0056b3",
                color: "#fff",
              },
            }}
          >
            <MailIcon />
          </IconButton>
        </Tooltip>
      </Box>
    </Drawer>
  );
};

export default Sidebar;
