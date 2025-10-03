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

export default function PediatricsCalculator() {
  const [rows, setRows] = useState([
    { name: "Six Long Examinations", score: "", total: 100, weight: 0.40 },
    { name: "Final Examination", score: "", total: 100, weight: 0.15 },
    {
      name: "Assignment / Structured Learning Exercise / Case Analysis / Quizzes",
      score: "",
      total: 100,
      weight: 0.15,
    },
    { name: "Objective Structured Oral Examination (OSOE)", score: "", total: 100, weight: 0.10 },
    {
      name: "Small Group Discussion / Plenary / Patient Encounter / Case Reporting / Field Simulation",
      score: "",
      total: 100,
      weight: 0.20,
    },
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
          sx={{ maxWidth: 1000, width: "100%", p: 3, borderRadius: "16px" }}
        >
          <Typography
            variant="h6"
            textAlign="center"
            fontWeight="bold"
            gutterBottom
          >
            Pediatrics Grade Calculator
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
