import React, { useState } from "react";
import { Box, Typography, Chip, Stack, Container } from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";
import WorkIcon from "@mui/icons-material/Work";
import ReplayIcon from "@mui/icons-material/Replay";
import BoltIcon from "@mui/icons-material/Bolt";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import ime from "../assets/ime.png";
import BIGDATA from "../assets/BIGDATA.jpg";

const experiences = [
  {
    title: "Développeuse Web",
    company: "BIGDATA CENTER",
    logo: BIGDATA,
    period: "Fév 2025 — Août 2025",
    shortDesc:
      "Conception d'une application web de portfolios professionnels.",
    fullDesc:
      "Conception et développement d'une application web de gestion de portfolios professionnels. Architecture REST avec un backend Django REST Framework et un frontend React.js + Tailwind CSS, offrant une interface intuitive et responsive.",
    technologies: ["React.js", "Django REST", "SQLite", "Tailwind CSS"],
    accent: "#6366f1",
    accentSoft: "rgba(99,102,241,0.12)",
    gradient: "linear-gradient(135deg, #4338ca 0%, #6366f1 100%)",
    number: "01",
  },
  {
    title: "Développeuse Web",
    company: "IME",
    logo: ime,
    period: "Juin 2023 — Sept 2023",
    shortDesc:
      "Conception d'une application web de gestion des équipements logistiques.",
    fullDesc:
      "Application web de suivi des équipements logistiques : gestion des emprunts, retours, état des matériels et alertes automatiques pour une meilleure traçabilité.",
    technologies: ["HTML", "CSS", "PHP", "MySQL"],
    accent: "#a855f7",
    accentSoft: "rgba(168,85,247,0.12)",
    gradient: "linear-gradient(135deg, #7c3aed 0%, #a855f7 100%)",
    number: "02",
  },
];

/* ─── Individual flip card ─── */
function FlipCard({ exp, index }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
      style={{ width: "100%" }}
    >
      {/* Perspective wrapper */}
      <Box
        onClick={() => setFlipped(!flipped)}
        sx={{
          perspective: "1800px",
          cursor: "pointer",
          height: { xs: "340px", sm: "290px" },
          width: "100%",
        }}
      >
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.65, type: "spring", stiffness: 110, damping: 20 }}
          style={{
            width: "100%",
            height: "100%",
            transformStyle: "preserve-3d",
            position: "relative",
          }}
        >
          {/* ── FRONT ── */}
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              borderRadius: "20px",
              background: "rgba(15,23,42,0.85)",
              backdropFilter: "blur(16px)",
              border: `1px solid rgba(255,255,255,0.07)`,
              p: { xs: 3, sm: 3.5 },
              display: "flex",
              flexDirection: "column",
              gap: 2,
              overflow: "hidden",
              transition: "box-shadow 0.3s",
              "&:hover": {
                boxShadow: `0 0 40px ${exp.accent}33`,
              },
              /* subtle top accent stripe */
              "&::before": {
                content: '""',
                position: "absolute",
                top: 0, left: 0, right: 0,
                height: "3px",
                background: exp.gradient,
                borderRadius: "20px 20px 0 0",
              },
            }}
          >
            {/* Header row */}
            <Stack direction="row" alignItems="center" justifyContent="space-between" gap={1}>
              {/* Icon + company */}
              <Stack direction="row" alignItems="center" gap={1.5}>
                <Box
                  sx={{
                    width: 38, height: 38,
                    borderRadius: "10px",
                    background: exp.gradient,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <WorkIcon sx={{ fontSize: "1.1rem", color: "#fff" }} />
                </Box>
                <Box component="img" src={exp.logo} alt={exp.company}
                  sx={{ width: 28, height: 28, objectFit: "contain", borderRadius: "6px" }} />
              </Stack>

              {/* Period pill */}
              <Stack direction="row" alignItems="center" gap={0.6}
                sx={{
                  bgcolor: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "30px",
                  px: 1.5, py: 0.5,
                }}>
                <CalendarTodayIcon sx={{ fontSize: "0.7rem", color: "#94a3b8" }} />
                <Typography sx={{ fontSize: "0.72rem", color: "#94a3b8", fontFamily: '"Space Mono", monospace', whiteSpace: "nowrap" }}>
                  {exp.period}
                </Typography>
              </Stack>
            </Stack>

            {/* Title + company name */}
            <Box>
              <Typography sx={{
                fontFamily: '"Playfair Display", Georgia, serif',
                fontWeight: 800,
                fontSize: { xs: "1.2rem", sm: "1.35rem" },
                color: "#f1f5f9",
                lineHeight: 1.2,
              }}>
                {exp.title}
              </Typography>
              <Typography sx={{
                fontFamily: '"Space Mono", monospace',
                fontSize: "0.78rem",
                color: exp.accent,
                mt: 0.4,
                letterSpacing: "0.06em",
              }}>
                {exp.company}
              </Typography>
            </Box>

            {/* Short description */}
            <Typography sx={{
              fontSize: "0.93rem",
              color: "#94a3b8",
              lineHeight: 1.65,
              flexGrow: 1,
            }}>
              {exp.shortDesc}
            </Typography>

            {/* Tech chips */}
            <Stack direction="row" flexWrap="wrap" gap={0.8} mt="auto">
              {exp.technologies.map((tech) => (
                <Chip key={tech} label={tech} size="small" sx={{
                  height: "24px",
                  bgcolor: exp.accentSoft,
                  color: exp.accent,
                  border: `1px solid ${exp.accent}55`,
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  fontFamily: '"Space Mono", monospace',
                  "& .MuiChip-label": { px: 1.2 },
                }} />
              ))}
            </Stack>

            {/* Flip hint */}
            <Typography sx={{
              fontSize: "0.68rem",
              color: "rgba(148,163,184,0.4)",
              textAlign: "right",
              fontFamily: '"Space Mono", monospace',
              mt: 0.5,
            }}>
              cliquer pour détails →
            </Typography>
          </Box>

          {/* ── BACK ── */}
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
              borderRadius: "20px",
              background: exp.gradient,
              p: { xs: 3, sm: 3.5 },
              display: "flex",
              flexDirection: "column",
              gap: 2.5,
              overflow: "hidden",
              "&::after": {
                content: '""',
                position: "absolute",
                bottom: "-40px", right: "-40px",
                width: "160px", height: "160px",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.06)",
                pointerEvents: "none",
              },
            }}
          >
            <Stack direction="row" alignItems="center" gap={1}>
              <BoltIcon sx={{ color: "rgba(255,255,255,0.9)", fontSize: "1.2rem" }} />
              <Typography sx={{
                fontFamily: '"Space Mono", monospace',
                fontWeight: 700,
                fontSize: "0.82rem",
                color: "rgba(255,255,255,0.9)",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}>
                Détails Techniques
              </Typography>
            </Stack>

            <Typography sx={{
              fontSize: { xs: "0.93rem", sm: "1rem" },
              lineHeight: 1.8,
              color: "rgba(255,255,255,0.88)",
              flexGrow: 1,
            }}>
              {exp.fullDesc}
            </Typography>

            <Stack direction="row" justifyContent="flex-end" alignItems="center" gap={0.8}
              sx={{ borderTop: "1px solid rgba(255,255,255,0.15)", pt: 1.5 }}>
              <Typography sx={{
                fontSize: "0.72rem",
                color: "rgba(255,255,255,0.6)",
                fontFamily: '"Space Mono", monospace',
              }}>
                retour
              </Typography>
              <ReplayIcon sx={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.6)" }} />
            </Stack>
          </Box>
        </motion.div>
      </Box>
    </motion.div>
  );
}

/* ─── Main section ─── */
export default function Experience() {
  return (
    <Box
      id="experience"
      sx={{
        py: { xs: 10, md: 16 },
        width: "100%",
        background: "linear-gradient(180deg, #020617 0%, #0d1628 100%)",
        color: "white",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background glow blobs */}
      <Box sx={{
        position: "absolute", top: "10%", left: "-100px",
        width: "380px", height: "380px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />
      <Box sx={{
        position: "absolute", bottom: "5%", right: "-80px",
        width: "320px", height: "320px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(168,85,247,0.08) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <Container maxWidth="md" sx={{ position: "relative" }}>

        {/* ── Section header ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <Stack direction="row" alignItems="center" justifyContent="center" gap={2} mb={2}>
            <Box sx={{ width: 32, height: 2, background: "linear-gradient(90deg,#6366f1,#a855f7)", borderRadius: 2 }} />
            <Typography sx={{
              fontFamily: '"Space Mono", monospace',
              fontSize: "0.75rem",
              letterSpacing: "0.22em",
              color: "#6366f1",
              textTransform: "uppercase",
              fontWeight: 700,
            }}>
              Parcours
            </Typography>
            <Box sx={{ width: 32, height: 2, background: "linear-gradient(90deg,#a855f7,#6366f1)", borderRadius: 2 }} />
          </Stack>

          <Typography
            variant="h2"
            textAlign="center"
            sx={{
              fontFamily: '"Playfair Display", Georgia, serif',
              fontWeight: 900,
              fontSize: { xs: "2.4rem", sm: "3.2rem", md: "4rem" },
              color: "#f1f5f9",
              lineHeight: 1.1,
              mb: 1.5,
            }}
          >
            Expériences{" "}
            <Box component="span" sx={{
              fontStyle: "italic",
              background: "linear-gradient(90deg, #6366f1, #a855f7)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              Professionnelles
            </Box>
          </Typography>

          <Typography textAlign="center" sx={{
            color: "#475569",
            mb: { xs: 7, md: 10 },
            fontFamily: '"Space Mono", monospace',
            fontSize: "0.82rem",
            letterSpacing: "0.08em",
          }}>
            Mon parcours technique et mes réalisations clés
          </Typography>
        </motion.div>

        {/* ── Vertical timeline ── */}
        <Box sx={{ position: "relative" }}>

          {/* Centre line */}
          <Box sx={{
            display: { xs: "none", md: "block" },
            position: "absolute",
            left: "50%",
            top: 0, bottom: 0,
            width: "2px",
            transform: "translateX(-50%)",
            background: "linear-gradient(180deg, transparent, rgba(99,102,241,0.3) 15%, rgba(168,85,247,0.3) 85%, transparent)",
          }} />

          {experiences.map((exp, index) => (
            <Box
              key={index}
              sx={{
                display: "flex",
                flexDirection: { xs: "column", md: "row" },
                alignItems: { xs: "stretch", md: "center" },
                justifyContent: index % 2 === 0 ? "flex-start" : "flex-end",
                mb: { xs: 4, md: 6 },
                position: "relative",
              }}
            >
              {/* Card — takes up ~46% width on desktop, alternating sides */}
              <Box sx={{
                width: { xs: "100%", md: "46%" },
                ml: { md: index % 2 === 0 ? 0 : "auto" },
                mr: { md: index % 2 === 0 ? "auto" : 0 },
              }}>
                <FlipCard exp={exp} index={index} />
              </Box>

              {/* Centre dot */}
              <Box sx={{
                display: { xs: "none", md: "block" },
                position: "absolute",
                left: "50%",
                top: "50%",
                transform: "translate(-50%, -50%)",
                zIndex: 2,
              }}>
                <Box sx={{
                  width: 14, height: 14,
                  borderRadius: "50%",
                  background: exp.gradient,
                  border: "3px solid #020617",
                  boxShadow: `0 0 16px ${exp.accent}88`,
                }} />
              </Box>

              {/* Year label on opposite side */}
              <Box sx={{
                display: { xs: "none", md: "flex" },
                position: "absolute",
                left: index % 2 === 0 ? "auto" : 0,
                right: index % 2 === 0 ? 0 : "auto",
                width: "46%",
                justifyContent: index % 2 === 0 ? "flex-end" : "flex-start",
                pr: index % 2 === 0 ? 4 : 0,
                pl: index % 2 === 0 ? 0 : 4,
                top: "50%",
                transform: "translateY(-50%)",
                pointerEvents: "none",
              }}>
                <Typography sx={{
                  fontFamily: '"Playfair Display", Georgia, serif',
                  fontSize: "4rem",
                  fontWeight: 900,
                  color: "rgba(99,102,241,0.07)",
                  lineHeight: 1,
                  userSelect: "none",
                }}>
                  {exp.number}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>

      </Container>
    </Box>
  );
}
