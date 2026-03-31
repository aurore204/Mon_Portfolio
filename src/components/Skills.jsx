import { Box, Typography, Container } from "@mui/material";
import { motion } from "framer-motion";
import ViewWeekIcon from "@mui/icons-material/ViewWeek";
import TerminalIcon from "@mui/icons-material/Terminal";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import StorageIcon from "@mui/icons-material/Storage";

const skillCategories = [
  {
    title: "Backend",
    icon: <TerminalIcon />,
    skills: ["Python","Java", "Rust", ],
    tag: "server-side",
    color: "#00d4ff",
    glow: "rgba(0,212,255,0.18)",
  },
  {
    title: "UI / UX",
    icon: <ViewWeekIcon />,
    skills: ["React.js", "Next.js", "Tailwind CSS", "HTML / CSS"],
    tag: "interfaces",
    color: "#2979ff",
    glow: "rgba(41,121,255,0.18)",
  },
  {
    title: "DevOps",
    icon: <AutorenewIcon />,
    skills: ["Docker", "Jenkins", "CI/CD", "Linux", "Groovy", "Kubernetes","Ansible"],
    tag: "infrastructure",
    color: "#00e5ff",
    glow: "rgba(0,229,255,0.18)",
  },
  {
    title: "Base de Données",
    icon: <StorageIcon />,
    skills: ["MySQL", "PostgreSQL","SQLITE", "MongoDB"],
    tag: "data",
    color: "#448aff",
    glow: "rgba(68,138,255,0.18)",
  },
];

export default function Skills() {
  return (
    <Box
      id="competences"
      sx={{
        py: { xs: 10, md: 16 },
        background: "#050c1a",
        width: "100%",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Ambient blobs */}
      <Box sx={{
        position: "absolute", top: "-100px", left: "20%",
        width: "500px", height: "500px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />
      <Box sx={{
        position: "absolute", bottom: "-80px", right: "10%",
        width: "400px", height: "400px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(41,121,255,0.07) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      {/* Grid texture */}
      <Box sx={{
        position: "absolute", inset: 0,
        backgroundImage: `
          linear-gradient(rgba(0,212,255,0.025) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,212,255,0.025) 1px, transparent 1px)
        `,
        backgroundSize: "60px 60px",
        pointerEvents: "none",
      }} />

      <Container maxWidth="lg" sx={{ position: "relative" }}>

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <Box sx={{ textAlign: "center", mb: { xs: 8, md: 12 } }}>
            <Typography sx={{
              fontFamily: '"Space Mono", monospace',
              fontSize: "0.75rem",
              letterSpacing: "0.3em",
              color: "#00d4ff",
              textTransform: "uppercase",
              mb: 2,
              fontWeight: 700,
            }}>
              Innovation Stack
            </Typography>

            <Typography sx={{
              fontFamily: '"Playfair Display", Georgia, serif',
              fontWeight: 900,
              fontSize: { xs: "2.8rem", sm: "3.8rem", md: "5rem" },
              color: "#e8f4ff",
              lineHeight: 0.95,
              letterSpacing: "-0.02em",
              mb: 2,
            }}>
              Maîtrise{" "}
              <Box component="span" sx={{
                fontStyle: "italic",
                background: "linear-gradient(90deg, #2979ff, #00d4ff)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                Technique
              </Box>
            </Typography>

            {/* Cyan ornament */}
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 2, mt: 3 }}>
              <Box sx={{ width: 50, height: 1, background: "linear-gradient(90deg, transparent, #00d4ff)" }} />
              <Box sx={{ width: 5, height: 5, borderRadius: "50%", background: "#00d4ff", boxShadow: "0 0 12px #00d4ffaa" }} />
              <Box sx={{ width: 50, height: 1, background: "linear-gradient(90deg, #00d4ff, transparent)" }} />
            </Box>
          </Box>
        </motion.div>

        {/* Category blocks */}
        <Box sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          gap: { xs: 4, md: 5 },
        }}>
          {skillCategories.map((cat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Box sx={{
                p: { xs: 3, md: 4 },
                borderRadius: "16px",
                border: `1px solid ${cat.color}22`,
                background: "rgba(255,255,255,0.025)",
                backdropFilter: "blur(12px)",
                transition: "all 0.35s ease",
                position: "relative",
                overflow: "hidden",
                "&:hover": {
                  border: `1px solid ${cat.color}55`,
                  background: cat.glow,
                  boxShadow: `0 0 40px ${cat.color}22`,
                  transform: "translateY(-4px)",
                },
                /* top-left glow dot */
                "&::before": {
                  content: '""',
                  position: "absolute",
                  top: 0, left: 0, right: 0,
                  height: "2px",
                  background: `linear-gradient(90deg, transparent, ${cat.color}, transparent)`,
                  opacity: 0.6,
                },
              }}>
                {/* Header row */}
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 3 }}>
                  <Box sx={{
                    width: 40, height: 40,
                    borderRadius: "10px",
                    border: `1px solid ${cat.color}44`,
                    background: `${cat.color}12`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: cat.color,
                    flexShrink: 0,
                    "& svg": { fontSize: "1.15rem" },
                  }}>
                    {cat.icon}
                  </Box>
                  <Box>
                    <Typography sx={{
                      fontFamily: '"Playfair Display", Georgia, serif',
                      fontSize: "1.3rem",
                      fontWeight: 800,
                      color: "#e8f4ff",
                      lineHeight: 1.1,
                    }}>
                      {cat.title}
                    </Typography>
                    <Typography sx={{
                      fontFamily: '"Space Mono", monospace',
                      fontSize: "0.6rem",
                      color: cat.color,
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      opacity: 0.75,
                    }}>
                      {cat.tag}
                    </Typography>
                  </Box>
                </Box>

                {/* Floating tag bubbles */}
                <Box sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 1.2,
                }}>
                  {cat.skills.map((skill, j) => (
                    <motion.div
                      key={j}
                      initial={{ opacity: 0, scale: 0.7, y: 10 }}
                      whileInView={{ opacity: 1, scale: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.4,
                        delay: i * 0.08 + j * 0.07,
                        type: "spring",
                        stiffness: 180,
                        damping: 14,
                      }}
                      whileHover={{ scale: 1.08, y: -3 }}
                    >
                      <Box sx={{
                        px: 2, py: 0.8,
                        borderRadius: "100px",
                        border: `1px solid ${cat.color}35`,
                        background: `${cat.color}0d`,
                        backdropFilter: "blur(8px)",
                        cursor: "default",
                        transition: "all 0.22s",
                        "&:hover": {
                          background: `${cat.color}22`,
                          border: `1px solid ${cat.color}88`,
                          boxShadow: `0 4px 20px ${cat.color}33`,
                        },
                      }}>
                        <Typography sx={{
                          fontFamily: '"Space Mono", monospace',
                          fontSize: "0.75rem",
                          color: cat.color,
                          letterSpacing: "0.05em",
                          fontWeight: 600,
                          whiteSpace: "nowrap",
                          textShadow: `0 0 20px ${cat.color}66`,
                        }}>
                          {skill}
                        </Typography>
                      </Box>
                    </motion.div>
                  ))}
                </Box>
              </Box>
            </motion.div>
          ))}
        </Box>

      </Container>
    </Box>
  );
}
