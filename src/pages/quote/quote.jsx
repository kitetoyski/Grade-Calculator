import React, { useState, useEffect } from "react";
import { Box, Button, Typography } from "@mui/material";
import { motion } from "framer-motion";

const MotionBox = motion(Box);

export default function MotivationalGiftBox() {
  const BOX_W = 260;
  const BOX_H = 160;
  const LID_H = 56;
  const BORDER = 6;
  const PAPER_W = BOX_W - 36;

  const [isOpen, setIsOpen] = useState(false);
  const [quote, setQuote] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchQuote = async () => {
    setLoading(true);
    setError(null);
    try {
      const resp = await fetch("https://api.api-ninjas.com/v1/quotes", {
        headers: { "X-Api-Key": "Jki0HFXxhzdSafos3Oz6Sw==Yaq7PJZ8KOMpsIAt" },
      });
      if (!resp.ok) throw new Error(`API error: ${resp.status}`);
      const data = await resp.json();
      if (Array.isArray(data) && data.length > 0) {
        const q = data[0].quote;
        const a = data[0].author;
        setQuote(`${q}${a ? ` — ${a}` : ""}`);
      } else {
        throw new Error("No quote returned");
      }
    } catch (e) {
      console.error("Failed to fetch quote:", e);
      setError("Could not fetch quote");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen && !quote) fetchQuote();
  }, [isOpen]);

  const toggleBox = () => setIsOpen((prev) => !prev);

  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      minHeight="100vh"
      bgcolor="#f3f6f8"
      gap={3}
    >
      {/* Gift Box */}
      <Box
        sx={{
          perspective: 1000,
          position: "relative",
          width: BOX_W,
          overflow: "visible",
        }}
      >
        {/* Base */}
        <MotionBox
          sx={{
            width: BOX_W,
            height: BOX_H,
            background: "#ff9800",
            border: `${BORDER}px solid #e65100`,
            borderRadius: 6,
            boxShadow: "6px 12px 28px rgba(0,0,0,0.32)",
            position: "relative",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
          }}
        >
          <Box sx={{ height: 12 }} />
        </MotionBox>

        {/* Lid */}
        <MotionBox
          onClick={toggleBox}
          animate={{ rotateX: isOpen ? -140 : 0 }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
          sx={{
            width: BOX_W,
            height: LID_H,
            background: "#f57c00",
            border: `${BORDER}px solid #e65100`,
            borderBottom: "none",
            borderTopLeftRadius: 8,
            borderTopRightRadius: 8,
            position: "absolute",
            top: -LID_H + Math.round(BORDER / 2),
            left: 0,
            transformOrigin: "center bottom",
            boxShadow: "0 10px 18px rgba(0,0,0,0.25)",
            cursor: "pointer",
            zIndex: isOpen ? 1 : 4,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            userSelect: "none",
          }}
        >
          <Typography
            variant="subtitle2"
            sx={{ color: "rgba(255,255,255,0.9)", fontWeight: 700 }}
          >
            {isOpen ? "Close Box" : "Open Box"}
          </Typography>
        </MotionBox>

        {/* Paper Slip */}
        <MotionBox
          initial={{ y: 60, opacity: 0 }}
          animate={isOpen ? { y: -180, opacity: 1 } : { y: 60, opacity: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          sx={{
            position: "absolute",
            bottom: 0,
            left: "10%",
            transform: "translateX(-50%)",
            width: PAPER_W,
            minHeight: 120,
            bgcolor: "white",
            borderRadius: 2,
            boxShadow: "0 12px 22px rgba(0,0,0,0.28)",
            p: 2.5,
            textAlign: "center",
            zIndex: 3,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "none",
            whiteSpace: "pre-wrap",
          }}
        >
          {loading ? (
            <Typography variant="body1">Loading...</Typography>
          ) : error ? (
            <Typography variant="body1" color="error">
              {error}
            </Typography>
          ) : (
            <Typography
              variant="body1"
              sx={{
                color: "rgba(0,0,0,0.85)",
                fontWeight: 700,
                lineHeight: 1.3,
              }}
            >
              {quote}
            </Typography>
          )}
        </MotionBox>
      </Box>

      {/* Actions */}
      <Box display="flex" gap={2}>
        <Button
          variant="outlined"
          onClick={fetchQuote}
          disabled={loading}
          sx={{ borderColor: "#1976d2", color: "#1976d2" }}
        >
          {loading ? "Fetching..." : "New Quote"}
        </Button>
      </Box>

      <Typography variant="h6" sx={{ color: "text.secondary" }}>
        Open the box to view quote
      </Typography>
    </Box>
  );
}
