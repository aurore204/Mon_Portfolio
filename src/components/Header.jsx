import { Box, Typography, Button, Container } from "@mui/material";
import { keyframes } from "@emotion/react";
import auroreImage from "../assets/AURORE1.jpeg";
//import auroreImage from "../assets/aurorcv.png";

const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const floatContinuous = keyframes`
  0%, 100% {
    transform: translateY(-10px);
  }
  50% {
    transform: translateY(-25px);
  }
`;

const shimmer = keyframes`
  0% {
    background-position: -1000px 0;
  }
  100% {
    background-position: 1000px 0;
  }
`;

function Header() {
  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        backgroundImage: `url(${auroreImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center 30%",
        backgroundRepeat: "no-repeat",
        textAlign: "center",
        color: "white",
        position: "relative",
        overflow: "hidden",
        "&::before": {
          content: '""',
          position: "absolute",
          width: "100%",
          height: "100%",
          background: "linear-gradient(135deg, rgba(30, 10, 60, 0.5) 0%, rgba(80, 40, 120, 0.5) 50%, rgba(30, 10, 60, 0.5) 100%)",
          zIndex: 0,
        },
        "&::after": {
          content: '""',
          position: "absolute",
          width: "100%",
          height: "100%",
          background: "radial-gradient(circle at 50% 50%, rgba(102, 126, 234, 0.1) 0%, transparent 70%)",
          zIndex: 0,
          pointerEvents: "none",
        },
      }}
    >
      <Container maxWidth={false} sx={{ width: "100%" }}>
        <Box
          sx={{
            animation: `${fadeInUp} 0.8s ease-out`,
            position: "relative",
            zIndex: 1,
          }}
        >
          <Typography
            variant="h3"
            component="p"
            sx={{
              fontWeight: 700,
              mb: 2,
              fontFamily: "Inter, sans-serif",
              fontSize: { xs: "0.9rem", md: "1rem" },
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "rgba(167, 139, 250, 0.9)",
              marginTop: "5%",
            }}
          >
          </Typography>

          <Typography
            variant="h1"
            component="h1"
            sx={{
              fontWeight: 900,
              mb: 1,
              fontFamily: "Inter, sans-serif",
              fontSize: { xs: "2.5rem", md: "5rem" },
              lineHeight: 1.1,
              color: "white",
              textShadow: "0 10px 30px rgba(102, 126, 234, 0.4)",
              animation: `${floatContinuous} 4s ease-in-out infinite`,
              letterSpacing: "-0.02em",
            }}
          >
            Mariane Aurore
          </Typography>

          <Typography
            variant="h2"
            component="h2"
            sx={{
              fontWeight: 900,
              mb: 4,
              fontFamily: "Inter, sans-serif",
              fontSize: { xs: "2.5rem", md: "5rem" },
              backgroundImage: "linear-gradient(90deg, #667eea 0%,rgb(233, 228, 238) 50%,rgb(230, 215, 231) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            Kouosseu
          </Typography>

          <Typography
            variant="h5"
            sx={{
              mb: 5,
              fontFamily: "Inter, sans-serif",
              fontSize: { xs: "1rem", md: "1.3rem" },
              fontWeight: 400,
              opacity: 0.9,
              color: "rgba(255, 255, 255, 0.85)",
              letterSpacing: "0.1em",
            }}
          >
            DevOps & Cloud / Developpeuse Full-stack
          </Typography>

          <Typography
            variant="body1"
            sx={{
              mb: 6,
              maxWidth: "650px",
              mx: "auto",
              opacity: 0.85,
              fontWeight: 300,
              fontSize: { xs: "0.95rem", md: "1.1rem" },
              lineHeight: 1.7,
              color: "rgba(176, 27, 27, 0.8)",
            }}
          >
          </Typography>

          <Box
            sx={{
              display: "flex",
              gap: 3,
              justifyContent: "center",
              mb: 5,
              flexWrap: "wrap",
            }}
          >
            <Button
              href="#projets"
              sx={{
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                color: "white",
                padding: "14px 48px",
                fontSize: "1rem",
                fontWeight: 700,
                borderRadius: "50px",
                textTransform: "none",
                fontFamily: "Inter, sans-serif",
                border: "none",
                cursor: "pointer",
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "translateY(-3px)",
                  boxShadow: "0 15px 40px rgba(102, 126, 234, 0.5)",
                  background: "linear-gradient(135deg, #5568d3 0%, #6a3f8f 100%)",
                },
              }}
            >
              Explorer Projects
            </Button>
            <Button
              href="#contact"
              sx={{
                color: "white",
                padding: "14px 48px",
                fontSize: "1rem",
                fontWeight: 700,
                borderRadius: "50px",
                textTransform: "none",
                fontFamily: "Inter, sans-serif",
                border: "2px solid rgba(255, 255, 255, 0.3)",
                backgroundColor: "rgba(255, 255, 255, 0.05)",
                cursor: "pointer",
                transition: "all 0.3s ease",
                backdropFilter: "blur(10px)",
                "&:hover": {
                  backgroundColor: "rgba(255, 255, 255, 0.1)",
                  borderColor: "rgba(164, 8, 8, 0.8)",
                  transform: "translateY(-3px)",
                  boxShadow: "0 15px 40px rgba(102, 126, 234, 0.3)",
                },
              }}
            >
              Me Contacter
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default Header;
