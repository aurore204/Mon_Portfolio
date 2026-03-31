import { Box, Typography, TextField, Button, Container, Alert, CircularProgress } from "@mui/material";
import { useState } from "react";
import { keyframes } from "@emotion/react";
import SendIcon from "@mui/icons-material/Send";
import EmailIcon from "@mui/icons-material/Email";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import emailjs from "@emailjs/browser";

// ─── REMPLACE CES 3 VALEURS APRÈS CONFIGURATION SUR emailjs.com ───
const EMAILJS_SERVICE_ID  = "service_528ra3g";
const EMAILJS_TEMPLATE_ID = "template_2ksyexn";
const EMAILJS_PUBLIC_KEY  = "RvORpRXVplwKpEUlq";


const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const pulse = keyframes`
  0%, 100% { box-shadow: 0 0 0 0 rgba(102,126,234,0.4); }
  50%       { box-shadow: 0 0 0 12px rgba(102,126,234,0); }
`;

const fieldSx = (glowColor) => ({
  "& .MuiOutlinedInput-root": {
    color: "white",
    backgroundColor: "rgba(255,255,255,0.03)",
    borderRadius: "10px",
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "0.95rem",
    transition: "all 0.25s ease",
    "& fieldset": { border: "1px solid rgba(255,255,255,0.09)" },
    "&:hover fieldset": { borderColor: "rgba(255,255,255,0.2)" },
    "&.Mui-focused fieldset": {
      borderColor: glowColor,
      borderWidth: "1px",
    },
    "&.Mui-focused": {
      backgroundColor: "rgba(255,255,255,0.05)",
      boxShadow: `0 0 24px ${glowColor}22`,
    },
  },
  "& input::placeholder, & textarea::placeholder": {
    color: "rgba(255,255,255,0.2)",
    fontFamily: "'DM Mono', monospace",
    fontSize: "0.75rem",
    letterSpacing: "0.1em",
    opacity: 1,
  },
});

function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: null, message: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (status.type === "error") setStatus({ type: null, message: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: null, message: "" });
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name:  formData.name,
          from_email: formData.email,
          message:    formData.message,
          to_email:   "aurorenjimegne@gmail.com",
        },
        EMAILJS_PUBLIC_KEY
      );
      setStatus({ type: "success", message: "Message envoyé ! Je te répondrai bientôt." });
      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      console.error(err);
      setStatus({
        type: "error",
        message: "Erreur lors de l'envoi. Écris-moi directement à aurorenjimegne@gmail.com",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      id="contact"
      sx={{
        py: { xs: 10, md: 16 },
        background: "radial-gradient(ellipse at 80% 20%, #0d0d1a 0%, #050508 60%, #0a0a12 100%)",
        position: "relative",
        overflow: "hidden",
        // Ambient blobs
        "&::before": {
          content: '""',
          position: "absolute",
          width: "600px", height: "600px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(102,126,234,0.07) 0%, transparent 70%)",
          top: "-200px", right: "-150px",
          pointerEvents: "none",
        },
        "&::after": {
          content: '""',
          position: "absolute",
          width: "400px", height: "400px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(240,147,251,0.05) 0%, transparent 70%)",
          bottom: "-100px", left: "-100px",
          pointerEvents: "none",
        },
      }}
    >
      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>

        {/* ── Header ── */}
        <Box sx={{ mb: { xs: 8, md: 10 }, animation: `${fadeUp} 0.5s ease-out both` }}>
          <Typography sx={{
            fontFamily: "'DM Mono', monospace",
            fontSize: "0.68rem",
            letterSpacing: "0.25em",
            color: "rgba(255,255,255,0.22)",
            textTransform: "uppercase",
            mb: 1.5,
          }}>
            — Contact
          </Typography>
          <Typography variant="h2" sx={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            color: "#fff",
            fontSize: { xs: "2.8rem", md: "4rem" },
            lineHeight: 1,
            letterSpacing: "-0.03em",
          }}>
            Ensemble{" "}
            <Box component="span" sx={{
              background: "linear-gradient(90deg, #667eea, #f093fb, #4facfe)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              Travaillons
            </Box>
          </Typography>
        </Box>

        {/* ── Layout ── */}
        <Box sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1.6fr" },
          gap: { xs: 6, md: 8 },
          alignItems: "start",
        }}>

          {/* ── Left — info ── */}
          <Box sx={{ animation: `${fadeUp} 0.5s ease-out 0.1s both` }}>
            <Typography sx={{
              color: "rgba(255,255,255,0.4)",
              fontSize: "0.95rem",
              lineHeight: 1.8,
              fontFamily: "'DM Sans', sans-serif",
              mb: 6,
            }}>
              Disponible pour une alternance DevOps dès septembre 2026. N'hésite pas à me contacter pour discuter d'une opportunité.
            </Typography>

            {/* Email */}
            <Box
              component="a"
              href="mailto:aurorenjimegne@gmail.com"
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2.5,
                mb: 3,
                p: 2.5,
                borderRadius: "14px",
                border: "1px solid rgba(255,255,255,0.07)",
                backgroundColor: "rgba(255,255,255,0.03)",
                backdropFilter: "blur(10px)",
                textDecoration: "none",
                transition: "all 0.25s ease",
                "&:hover": {
                  borderColor: "#667eea55",
                  backgroundColor: "rgba(102,126,234,0.06)",
                  transform: "translateX(6px)",
                  "& .contact-icon": { animation: `${pulse} 1s ease infinite` },
                },
              }}
            >
              <Box
                className="contact-icon"
                sx={{
                  width: 44, height: 44,
                  borderRadius: "10px",
                  background: "linear-gradient(135deg, #667eea, #764ba2)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <EmailIcon sx={{ color: "white", fontSize: "1.2rem" }} />
              </Box>
              <Box>
                <Typography sx={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: "0.62rem",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.25)",
                  mb: 0.3,
                }}>Email</Typography>
                <Typography sx={{
                  color: "rgba(255,255,255,0.75)",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.9rem",
                  fontWeight: 500,
                }}>aurorenjimegne@gmail.com</Typography>
              </Box>
              <ArrowOutwardIcon sx={{ color: "rgba(255,255,255,0.2)", fontSize: "1rem", ml: "auto" }} />
            </Box>

            {/* LinkedIn */}
            <Box
              component="a"
              href="https://linkedin.com/in/aurore-njimegne"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2.5,
                p: 2.5,
                borderRadius: "14px",
                border: "1px solid rgba(255,255,255,0.07)",
                backgroundColor: "rgba(255,255,255,0.03)",
                backdropFilter: "blur(10px)",
                textDecoration: "none",
                transition: "all 0.25s ease",
                "&:hover": {
                  borderColor: "#4facfe55",
                  backgroundColor: "rgba(79,172,254,0.06)",
                  transform: "translateX(6px)",
                },
              }}
            >
              <Box sx={{
                width: 44, height: 44,
                borderRadius: "10px",
                background: "linear-gradient(135deg, #4facfe, #00f2fe)",
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0,
              }}>
                <LinkedInIcon sx={{ color: "white", fontSize: "1.2rem" }} />
              </Box>
              <Box>
                <Typography sx={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: "0.62rem",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.25)",
                  mb: 0.3,
                }}>LinkedIn</Typography>
                <Typography sx={{
                  color: "rgba(255,255,255,0.75)",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.9rem",
                  fontWeight: 500,
                }}>aurore-njimegne</Typography>
              </Box>
              <ArrowOutwardIcon sx={{ color: "rgba(255,255,255,0.2)", fontSize: "1rem", ml: "auto" }} />
            </Box>
          </Box>

          {/* ── Right — Form ── */}
          <Box
            sx={{
              borderRadius: "20px",
              border: "1px solid rgba(255,255,255,0.08)",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
              backgroundColor: "rgba(255,255,255,0.04)",
              p: { xs: 3, md: 5 },
              position: "relative",
              overflow: "hidden",
              animation: `${fadeUp} 0.5s ease-out 0.2s both`,
              // top gradient bar
              "&::before": {
                content: '""',
                position: "absolute",
                top: 0, left: 0, right: 0,
                height: "2px",
                background: "linear-gradient(90deg, #667eea, #f093fb, #4facfe)",
              },
            }}
          >
            {status.type && (
              <Alert
                severity={status.type}
                onClose={() => setStatus({ type: null, message: "" })}
                sx={{
                  mb: 3,
                  backgroundColor: status.type === "success"
                    ? "rgba(79,172,254,0.1)"
                    : "rgba(240,147,251,0.1)",
                  border: `1px solid ${status.type === "success" ? "#4facfe44" : "#f093fb44"}`,
                  color: "rgba(255,255,255,0.8)",
                  borderRadius: "10px",
                }}
              >
                {status.message}
              </Alert>
            )}

            <form onSubmit={handleSubmit}>
              {/* Name */}
              <Box sx={{ mb: 3 }}>
                <Typography sx={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: "0.65rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.3)",
                  mb: 1.2,
                }}>Nom</Typography>
                <TextField fullWidth placeholder="VOTRE NOM" name="name"
                  value={formData.name} onChange={handleChange}
                  required disabled={loading} sx={fieldSx("#667eea")} />
              </Box>

              {/* Email */}
              <Box sx={{ mb: 3 }}>
                <Typography sx={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: "0.65rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.3)",
                  mb: 1.2,
                }}>Email</Typography>
                <TextField fullWidth placeholder="VOTRE@EMAIL.COM" name="email"
                  type="email" value={formData.email} onChange={handleChange}
                  required disabled={loading} sx={fieldSx("#f093fb")} />
              </Box>

              {/* Message */}
              <Box sx={{ mb: 4 }}>
                <Typography sx={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: "0.65rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.3)",
                  mb: 1.2,
                }}>Message</Typography>
                <TextField fullWidth placeholder="VOTRE MESSAGE..." name="message"
                  multiline rows={5} value={formData.message} onChange={handleChange}
                  required disabled={loading} sx={fieldSx("#4facfe")} />
              </Box>

              {/* Submit */}
              <Button
                type="submit"
                fullWidth
                disabled={loading}
                endIcon={loading
                  ? <CircularProgress size={16} sx={{ color: "white" }} />
                  : <SendIcon sx={{ fontSize: "1rem !important" }} />
                }
                sx={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700,
                  fontSize: "0.95rem",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "white",
                  background: "linear-gradient(90deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",
                  backgroundSize: "200% auto",
                  borderRadius: "10px",
                  py: 1.8,
                  border: "none",
                  transition: "all 0.35s ease",
                  "&:hover:not(:disabled)": {
                    backgroundPosition: "right center",
                    transform: "translateY(-3px)",
                    boxShadow: "0 16px 40px rgba(102,126,234,0.35)",
                  },
                  "&:disabled": { opacity: 0.5 },
                }}
              >
                {loading ? "Envoi en cours..." : "Envoyer le message"}
              </Button>
            </form>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default Contact;
