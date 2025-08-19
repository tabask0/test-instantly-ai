import React, { useState } from "react";
import { Box, Button, Modal, Typography } from "@mui/material";

export default function TestPage() {
  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" sx={{ mb: 2 }}>
        Test Page for Modal
      </Typography>

      <Button variant="contained" onClick={handleOpen}>
        Open Test Modal
      </Button>

      <Modal open={open} onClose={handleClose} aria-labelledby="test-modal">
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 400,
            bgcolor: "background.paper",
            border: "2px solid #000",
            boxShadow: 24,
            p: 4,
          }}
        >
          <Typography variant="h6" component="h2">
            Test Modal
          </Typography>
          <Typography sx={{ mt: 2 }}>
            This is a test modal to check if the hasOwnProperty error is
            resolved.
          </Typography>
          <Button onClick={handleClose} sx={{ mt: 2 }}>
            Close
          </Button>
        </Box>
      </Modal>
    </Box>
  );
}
