import * as React from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { useNavigate } from "react-router-dom";

export default function LegalMedCard() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minWidth: 300,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        mt: 5,
      }}
    >
      <Card
        sx={{
          p: 2,
          width: 300,       // 🔹 fixed width
          height: 200,
          borderRadius: "20px",
          boxShadow: "0 8px 30px rgba(0,0,0,0.2)",
          transition: "transform 0.3s ease, box-shadow 0.3s ease",
          "&:hover": {
            transform: "translateY(-10px) scale(1.03)",
            boxShadow: "0 12px 40px rgba(0,0,0,0.3)",
          },
          background: "linear-gradient(135deg, #ffffff 0%, #f9f9f9 100%)",
        }}
      >
        <CardContent>
       
          <Typography
            variant="h5"
            component="div"
            sx={{ fontWeight: "bold", mb: 1 }}
          >
            Legal Medicine
          </Typography>
          
        </CardContent>
        <CardActions sx={{mt:5, ml:8}}>
          <Button
            size="small"
            variant="contained"
            sx={{
              borderRadius: "10px",
              textTransform: "none",
              px: 3,
              background:
                "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
              boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
              "&:hover": {
                background:
                  "linear-gradient(135deg, #2575fc 0%, #6a11cb 100%)",
              },
            }}
            onClick= {()=> navigate('/legal-medicine')}

          >
            Calculate
          </Button>
        </CardActions>
      </Card>
    </Box>
  );
}
