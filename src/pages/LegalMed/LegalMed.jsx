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

export default function QuizLongFinalCalculator() {
  const [rows, setRows] = useState([
    { name: "QUIZZES / RECITATION", score: "", total: 100, weight: 0.15 },
    { name: "LONG EXAMS", score: "", total: 100, weight: 0.45 },
    { name: "FINAL EXAM", score: "", total: 100, weight: 0.40 },
  ]);

  const [finalGrade, setFinalGrade] = useState(null);

  const handleChange = (index, field, value) => {
    const newRows = [...rows];
    newRows[index][field] = value;
    setRows(newRows);
  };

  const calculate = () => {
    let totalWeighted = 0;

    rows.forEach((row) => {
      const score = parseFloat(row.score) || 0;
      const total = parseFloat(row.total) || 1;
      const running = score / total;
      totalWeighted += running * row.weight * 100; // percentage
    });

    setFinalGrade(totalWeighted.toFixed(2));

    Swal.fire({
      icon: totalWeighted >= 65 ? "success" : totalWeighted >= 60 ? "warning" : "error",
      title:
        totalWeighted >= 65
          ? "Congratulations! 🎉"
          : totalWeighted >= 60
          ? "For Removals, kaya pa doc! 📝"
          : "Failed 😢",
      html: `<p><b>Final Grade:</b> ${totalWeighted.toFixed(2)}%</p>`,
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
            Legal Medicine Grade Calculator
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

          {finalGrade && (
            <Alert
              severity={
                finalGrade >= 65 ? "success" : finalGrade >= 60 ? "warning" : "error"
              }
              sx={{ mt: 2 }}
            >
              Final Grade: {finalGrade}% <br />
              {finalGrade >= 65
                ? "Congratulations! 🎉"
                : finalGrade >= 60
                ? "For Removals, kaya pa doc! 📝"
                : "Failed 😢"}
            </Alert>
          )}
        </Paper>
      </Box>
    </Container>
  );
}
