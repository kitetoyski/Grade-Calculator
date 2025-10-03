import React from "react";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Fab from "@mui/material/Fab";
import { useNavigate } from "react-router-dom";
import CardGiftcardIcon from "@mui/icons-material/CardGiftcard"; // 🎁 icon

// your cards
import NeuroCard from "../components/NeuroCard";
import LegalMedCard from "../components/LegalMedCard";
import OBCard from "../components/OBCard";
import OphthalmologyCard from "../components/ophthalmologyCard";
import OrthoCard from "../components/OrthoCard";
import PediaCard from "../components/PediaCard";
import PharmaCard from "../components/PharmaCard";
import PsychCard from "../components/PsychCard";
import SurgeryCard from "../components/SurgeryCard";
import Toolbar from "@mui/material/Toolbar"; // spacer for AppBar

export default function Home() {
  const navigate = useNavigate();

  return (
    <Container maxWidth="xl">
      {/* Spacer for navbar height */}
      <Toolbar />

      <Box sx={{ flexGrow: 1, p: 5 }}>
        <Typography variant="h4" gutterBottom>
          Subjects
        </Typography>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={4}>
            <NeuroCard />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <OphthalmologyCard />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <LegalMedCard />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <OBCard />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <OrthoCard />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <PediaCard />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <PharmaCard />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <PsychCard />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <SurgeryCard />
          </Grid>
        </Grid>
      </Box>

      {/* Floating Action Button (FAB) */}
      <Fab
        color="primary"
        aria-label="quotes"
        onClick={() => navigate("/quote")}
        sx={{
          position: "fixed",
          bottom: 24,
          right: 24,
          boxShadow: "0px 4px 12px rgba(0,0,0,0.3)",
        }}
      >
        <CardGiftcardIcon />
      </Fab>
    </Container>
  );
}
