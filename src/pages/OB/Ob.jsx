import React, { useState } from "react";
import {
  TextField,
  Button,
  Box,
  Typography,
  Paper,
  Container,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Alert,
} from "@mui/material";
import Swal from "sweetalert2";
import NavTabs from "../../components/Tabs";

export default function OB() {
  const [rows, setRows] = useState([
    // Didactics
    { name: "Module", score: "", total: 100, weight: 0.6, group: "Didactics" },
    { name: "Final", score: "", total: 100, weight: 0.3, group: "Didactics" },
    { name: "Journal", score: "", total: 100, weight: 0.05, group: "Didactics" },
    { name: "Infographic", score: "", total: 100, weight: 0.05, group: "Didactics" },
    // Clinics
    { name: "SGD", score: "", total: 100, weight: 0.3, group: "Clinics" },
    { name: "Case Report", score: "", total: 100, weight: 0.5, group: "Clinics" },
    { name: "Clinical Exit", score: "", total: 100, weight: 0.2, group: "Clinics" },
  ]);

  const [finalResult, setFinalResult] = useState(null);

  const handleChange = (index, field, value) => {
    const newRows = [...rows];
    newRows[index][field] = value;
    setRows(newRows);
  };

  const calculate = () => {
    let didacticsWeighted = 0;
    let clinicsWeighted = 0;

    rows.forEach((row) => {
      const score = parseFloat(row.score) || 0;
      const total = parseFloat(row.total) || 1;
      const running = score / total;
      const weighted = running * row.weight * 100;

      if (row.group === "Didactics") {
        didacticsWeighted += weighted;
      } else {
        clinicsWeighted += weighted;
      }
    });

    // Apply overall weights: Didactics 70%, Clinics 30%
    const didacticsFinal = didacticsWeighted * 0.7;
    const clinicsFinal = clinicsWeighted * 0.3;
    const total = didacticsFinal + clinicsFinal;

    setFinalResult({
      didactics: didacticsWeighted.toFixed(2),
      clinics: clinicsWeighted.toFixed(2),
      total: total.toFixed(2),
    });

    Swal.fire({
      icon: total >= 65 ? "success" : total >= 60 ? "warning" : "error",
      title:
        total >= 65
          ? "Congratulations! 🎉"
          : total >= 60
          ? "For Removals 📝"
          : "Failed ❌",
      html: `
        <p><b>Didactics:</b> ${didacticsWeighted.toFixed(2)}%</p>
        <p><b>Clinics:</b> ${clinicsWeighted.toFixed(2)}%</p>
        <p><b>Final Grade:</b> ${total.toFixed(2)}%</p>
      `,
      showConfirmButton: false,
      timer: 3000,
    });
  };

  return (
    <Container sx={{ mt: 7 }}>
      <NavTabs />
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#f5f5f5",
          p: 2,
        }}
      >
        <Paper
          elevation={10}
          sx={{ maxWidth: 1000, width: "100%", p: 3, borderRadius: "16px" }}
        >
          <Typography
            variant="h6"
            textAlign="center"
            fontWeight="bold"
            gutterBottom
          >
            Obgyne
              </Typography>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Component</TableCell>
                  <TableCell>Score</TableCell>
                  <TableCell>Total</TableCell>
                  <TableCell>Running</TableCell>
                  <TableCell>Weight</TableCell>
                  <TableCell>Weighted Total</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {rows.map((row, index) => {
                  const score = parseFloat(row.score) || 0;
                  const total = parseFloat(row.total) || 1;
                  const running = score / total;
                  const weighted = running * row.weight * 100;

                  return (
                    <TableRow key={row.name}>
                      <TableCell>{row.group} - {row.name}</TableCell>
                      <TableCell>
                        <TextField
                          type="number"
                          value={row.score}
                          onChange={(e) =>
                            handleChange(index, "score", e.target.value)
                          }
                          size="small"
                        />
                      </TableCell>
                      <TableCell>
                        <TextField
                          type="number"
                          value={row.total}
                          onChange={(e) =>
                            handleChange(index, "total", e.target.value)
                          }
                          size="small"
                        />
                      </TableCell>
                      <TableCell>{(running * 100).toFixed(2)}%</TableCell>
                      <TableCell>{(row.weight * 100).toFixed(0)}%</TableCell>
                      <TableCell>{weighted.toFixed(2)}%</TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>

          <Box mt={2}>
            <Button variant="contained" fullWidth onClick={calculate}>
              Compute Final Grade
            </Button>
          </Box>

          {finalResult && (
            <Alert
              severity={
                finalResult.total >= 65
                  ? "success"
                  : finalResult.total >= 60
                  ? "warning"
                  : "error"
              }
              sx={{ mt: 2 }}
            >
              Didactics: {finalResult.didactics}% <br />
              Clinics: {finalResult.clinics}% <br />
              Final Grade: {finalResult.total}% <br />
              {finalResult.total >= 65
                ? "Congratulations! 🎉"
                : finalResult.total >= 60
                ? "For Removals, kaya pa doc! 📝"
                : "Failed 😢"}
            </Alert>
          )}
        </Paper>
      </Box>
    </Container>
  );
}
