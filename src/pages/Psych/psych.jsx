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

export default function PsychiatryCalculator() {
  const [rows, setRows] = useState([
    // Didactics 60%
    { name: "Long Exams (LO1, LO5, LO6)", score: "", total: 100, weight: 0.50 * 0.60 },
    { name: "SGDs (LO1, LO2)", score: "", total: 100, weight: 0.15 * 0.60 },
    { name: "Quizzes (LO1)", score: "", total: 100, weight: 0.10 * 0.60 },
    { name: "Project (All LOs) - Group", score: "", total: 100, weight: 0.05 * 0.60 },
    { name: "Final Exam (LO1)", score: "", total: 100, weight: 0.20 * 0.60 },

    // Preceptorial 40%
    { name: "Summative (All LOs)", score: "", total: 100, weight: 0.25 * 0.40 },
    { name: "Oral Case Presentation (Group)", score: "", total: 100, weight: 0.35 * 0.40 },
    { name: "Written Report", score: "", total: 100, weight: 0.40 * 0.40 },
  ]);

  const [finalResult, setFinalResult] = useState(null);

  const handleChange = (index, field, value) => {
    const newRows = [...rows];
    newRows[index][field] = value;
    setRows(newRows);
  };

  const calculate = () => {
    let totalGrade = 0;

    rows.forEach((row) => {
      const score = parseFloat(row.score) || 0;
      const total = parseFloat(row.total) || 1;
      const running = score / total;
      const weighted = running * row.weight * 100;
      totalGrade += weighted;
    });

    setFinalResult({
      total: totalGrade.toFixed(2),
    });

    Swal.fire({
      icon:
        totalGrade >= 65 ? "success" : totalGrade >= 60 ? "warning" : "error",
      title:
        totalGrade >= 65
          ? "Congratulations! 🎉"
          : totalGrade >= 60
          ? "For Removals 📝"
          : "Failed ❌",
      html: `<p><b>Final Grade:</b> ${totalGrade.toFixed(2)}%</p>`,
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
            Psychiatry Grade Calculator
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
                      <TableCell>{(row.weight * 100).toFixed(2)}%</TableCell>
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
              Final Grade: {finalResult.total}% <br />
              {finalResult.total >= 65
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
