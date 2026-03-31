import { Box, Typography, Container, Stack } from "@mui/material";
import { motion } from "framer-motion";
import SchoolIcon from "@mui/icons-material/School";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";

const formations = [
  {
    diploma: "Master spécialité Cloud Computing & DevOps",
    school: "EPITECH",
    year: "2025 — 2028",
    description:
      "Esprit d'équipe, pédagogie par projet : apprendre à apprendre. Formation d'excellence axée sur l'innovation et la pratique intensive.",
    index_label: "01",
  },
  {
    diploma: "Licence en Génie Logiciel",
    school: "IME",
    year: "2022 — 2025",
    description:
      "Formation complète en programmation et algorithmes. Solides bases en développement logiciel, structures de données et conception orientée objet.",
    index_label: "02",
  },
];

export default function Formation() {
  return (
    <Box
      id="formation"
      sx={{
        py: { xs: 10, md: 16 },
        background: "#0a0a0a",
        width: "100%",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle gold glow top */}
      <Box sx={{
        position: "absolute", inset: 0,
        backgroundImage: `radial-gradient(ellipse 80% 50% at 50% 0%, rgba(212,175,55,0.06) 0%, transparent 60%)`,
        pointerEvents: "none",
      }} />

      <Container maxWidth="lg" sx={{ position: "relative" }}>

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Box sx={{ textAlign: "center", mb: { xs: 8, md: 12 } }}>
            <Typography sx={{
              fontFamily: '"Cormorant Garamond", Georgia, serif',
              fontSize: { xs: "0.75rem", md: "0.8rem" },
              letterSpacing: "0.35em",
              color: "#c9a84c",
              textTransform: "uppercase",
              mb: 2,
              fontWeight: 600,
            }}>
              Parcours Académique
            </Typography>

            <Typography sx={{
              fontFamily: '"Cormorant Garamond", Georgia, serif',
              fontWeight: 700,
              fontSize: { xs: "3rem", sm: "4rem", md: "5.5rem" },
              color: "#f5f0e8",
              lineHeight: 0.95,
              letterSpacing: "-0.02em",
            }}>
              Formation
            </Typography>

            {/* Gold ornament */}
            <Box sx={{
              display: "flex", alignItems: "center",
              justifyContent: "center", gap: 2, mt: 3,
            }}>
              <Box sx={{ width: 60, height: 1, background: "linear-gradient(90deg, transparent, #c9a84c)" }} />
              <Box sx={{
                width: 6, height: 6, borderRadius: "50%",
                background: "#c9a84c",
                boxShadow: "0 0 10px #c9a84c88",
              }} />
              <Box sx={{ width: 60, height: 1, background: "linear-gradient(90deg, #c9a84c, transparent)" }} />
            </Box>
          </Box>
        </motion.div>

        {/* ── Cards grid ── */}
        <Box sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          gap: { xs: 3, md: 4 },
        }}>
          {formations.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: i * 0.15 }}
            >
              <Box
                sx={{
                  position: "relative",
                  border: "1px solid rgba(201,168,76,0.2)",
                  borderRadius: "4px",
                  p: { xs: 3.5, md: 4.5 },
                  background: "rgba(255,255,255,0.02)",
                  transition: "all 0.35s ease",
                  overflow: "hidden",
                  height: "100%",
                  "&:hover": {
                    background: "rgba(201,168,76,0.04)",
                    border: "1px solid rgba(201,168,76,0.45)",
                    transform: "translateY(-4px)",
                    boxShadow: "0 20px 60px rgba(201,168,76,0.08)",
                  },
                  /* top-left corner accent */
                  "&::before": {
                    content: '""',
                    position: "absolute",
                    top: 0, left: 0,
                    width: 36, height: 36,
                    borderTop: "2px solid rgba(201,168,76,0.55)",
                    borderLeft: "2px solid rgba(201,168,76,0.55)",
                    borderRadius: "4px 0 0 0",
                  },
                  /* bottom-right corner accent */
                  "&::after": {
                    content: '""',
                    position: "absolute",
                    bottom: 0, right: 0,
                    width: 36, height: 36,
                    borderBottom: "2px solid rgba(201,168,76,0.55)",
                    borderRight: "2px solid rgba(201,168,76,0.55)",
                    borderRadius: "0 0 4px 0",
                  },
                }}
              >
                {/* Watermark number */}
                <Typography sx={{
                  position: "absolute",
                  top: 10, right: 18,
                  fontFamily: '"Cormorant Garamond", Georgia, serif',
                  fontSize: "5rem",
                  fontWeight: 700,
                  color: "rgba(201,168,76,0.06)",
                  lineHeight: 1,
                  userSelect: "none",
                  pointerEvents: "none",
                }}>
                  {item.index_label}
                </Typography>

                {/* Icon circle */}
                <Box sx={{
                  width: 48, height: 48,
                  borderRadius: "50%",
                  border: "1px solid rgba(201,168,76,0.35)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  mb: 3,
                  background: "rgba(201,168,76,0.06)",
                }}>
                  <SchoolIcon sx={{ fontSize: "1.25rem", color: "#c9a84c" }} />
                </Box>

                {/* Diploma */}
                <Typography sx={{
                  fontFamily: '"Cormorant Garamond", Georgia, serif',
                  fontSize: { xs: "1.6rem", md: "1.95rem" },
                  fontWeight: 700,
                  color: "#f5f0e8",
                  lineHeight: 1.15,
                  mb: 0.8,
                }}>
                  {item.diploma}
                </Typography>

                {/* School */}
                <Typography sx={{
                  fontFamily: '"Space Mono", monospace',
                  fontSize: "0.75rem",
                  color: "#c9a84c",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  fontWeight: 700,
                  mb: 1.5,
                }}>
                  {item.school}
                </Typography>

                {/* Year */}
                <Stack direction="row" alignItems="center" gap={0.8} mb={3}>
                  <CalendarTodayIcon sx={{ fontSize: "0.7rem", color: "rgba(245,240,232,0.28)" }} />
                  <Typography sx={{
                    fontFamily: '"Space Mono", monospace',
                    fontSize: "0.7rem",
                    color: "rgba(245,240,232,0.3)",
                    letterSpacing: "0.08em",
                  }}>
                    {item.year}
                  </Typography>
                </Stack>

                {/* Thin gold separator */}
                <Box sx={{
                  width: "100%", height: "1px",
                  background: "linear-gradient(90deg, rgba(201,168,76,0.4), transparent)",
                  mb: 3,
                }} />

                {/* Description */}
                <Typography sx={{
                  fontSize: "0.95rem",
                  color: "rgba(245,240,232,0.48)",
                  lineHeight: 1.85,
                  fontFamily: '"EB Garamond", Georgia, serif',
                }}>
                  {item.description}
                </Typography>
              </Box>
            </motion.div>
          ))}
        </Box>

      </Container>
    </Box>
  );
}
