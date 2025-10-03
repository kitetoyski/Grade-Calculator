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

export default function OphthalmologyCalculator() {
  const [rows, setRows] = useState([
    { name: "Module 1-3 Long Exam", score: "", total: 100, weight: 0.25 },
    { name: "Module 4-6 Long Exam", score: "", total: 100, weight: 0.25 },
    { name: "Module 7-9 Long Exam", score: "", total: 100, weight: 0.25 },
    { name: "Final Exam", score: "", total: 100, weight: 0.25 },
  ]);

  const [finalResult, setFinalResult] = useState(null);

  const handleChange = (index, field, value) => {
    const newRows = [...rows];
    newRows[index][field] = value;
    setRows(newRows);
  };

  const calculate = () => {
    let totalGrade = 0;
    let examSum = 0;
    let examCount = 0;

    rows.forEach((row, index) => {
      const score = parseFloat(row.score) || 0;
      const total = parseFloat(row.total) || 1;
      const running = score / total;
      const weighted = running * row.weight * 100;

      totalGrade += weighted;

      // For exemption rule (only first 3 long exams)
      if (index < 3) {
        examSum += running * 100;
        examCount++;
      }
    });

    const prefinal = examSum / examCount;
    let exempted = false;

    if (prefinal >= 84.95) {
      exempted = true;
      // Ignore final exam → only use 3 long exams (equal 33.3% each)
      totalGrade = prefinal; 
    }

    setFinalResult({
      prefinal: prefinal.toFixed(2),
      total: totalGrade.toFixed(2),
      exempted,
    });

    Swal.fire({
      icon:
        totalGrade >= 65 ? "success" : totalGrade >= 60 ? "warning" : "error",
      title: exempted
        ? "Exempted from Final Exam 🎉"
        : totalGrade >= 65
        ? "Congratulations! 🎉"
        : totalGrade >= 60
        ? "For Removals 📝"
        : "Failed ❌",
      html: `
        <p><b>Prefinal (Long Exams Average):</b> ${prefinal.toFixed(2)}%</p>
        <p><b>Final Grade:</b> ${totalGrade.toFixed(2)}%</p>
        ${
          exempted
            ? "<p style='color:green'><b>Exempted from Final Exam ✅</b></p>"
            : ""
        }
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
          sx={{ maxWidth: 900, width: "100%", p: 3, borderRadius: "16px" }}
        >
          <Typography
            variant="h6"
            textAlign="center"
            fontWeight="bold"
            gutterBottom
          >
            Ophthalmology Grade Calculator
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
                      <TableCell>{row.name}</TableCell>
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
              Prefinal (Long Exams Average): {finalResult.prefinal}% <br />
              Final Grade: {finalResult.total}% <br />
              {finalResult.exempted
                ? "✅ Exempted from Final Exam!"
                : finalResult.total >= 65
                ? "Congratulations! 🎉"
                : finalResult.total >= 60
                ? "For Removals 📝"
                : "Failed 😢"}
            </Alert>
          )}
        </Paper>
      </Box>
    </Container>
  );
}
