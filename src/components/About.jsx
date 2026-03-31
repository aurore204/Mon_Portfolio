import { Box, Typography, Container, Chip } from "@mui/material";
import { keyframes } from "@emotion/react";
import FavoriteIcon from "@mui/icons-material/Favorite";
import CodeIcon from "@mui/icons-material/Code";
import GroupsIcon from "@mui/icons-material/Groups";
import BoltIcon from "@mui/icons-material/Bolt";
import StarIcon from "@mui/icons-material/Star";

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(30px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const slideIn = keyframes`
  from { opacity: 0; transform: translateX(-60px); }
  to   { opacity: 1; transform: translateX(0); }
`;

const expandWidth = keyframes`
  from { width: 0; }
  to   { width: 80px; }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50%       { transform: translateY(-12px) rotate(3deg); }
`;

const traits = [
  { label: "Passionnée",     icon: <FavoriteIcon sx={{ fontSize: "1rem" }} />, delay: "0.5s" },
  { label: "Esprit d'équipe", icon: <GroupsIcon   sx={{ fontSize: "1rem" }} />, delay: "0.65s" },
  { label: "Dynamique",      icon: <BoltIcon      sx={{ fontSize: "1rem" }} />, delay: "0.8s" },
  { label: "Sérieuse",       icon: <StarIcon      sx={{ fontSize: "1rem" }} />, delay: "0.95s" },
];

function About() {
  return (
    <Box
      id="Apropos"
      sx={{
        py: { xs: 10, md: 16 },
        background: "#0d0f1a",
        width: "100%",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* ── Decorative background orbs ── */}
      <Box sx={{
        position: "absolute", top: "-80px", right: "-80px",
        width: "420px", height: "420px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(102,126,234,0.12) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />
      <Box sx={{
        position: "absolute", bottom: "-60px", left: "10%",
        width: "300px", height: "300px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(118,75,162,0.10) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      {/* ── Large floating initials / monogram ── */}
      <Box sx={{
        position: "absolute",
        right: { xs: "-20px", md: "4%" },
        top: "50%",
        transform: "translateY(-50%)",
        fontFamily: '"Playfair Display", Georgia, serif',
        fontSize: { xs: "180px", md: "260px" },
        fontWeight: 900,
        color: "rgba(102,126,234,0.05)",
        lineHeight: 1,
        userSelect: "none",
        pointerEvents: "none",
        letterSpacing: "-0.05em",
        animation: `${float} 8s ease-in-out infinite`,
      }}>
        A
      </Box>

      <Container maxWidth="lg" sx={{ px: { xs: 3, sm: 4, md: 6 }, position: "relative" }}>

        {/* ── Section label ── */}
        <Box sx={{
          display: "flex", alignItems: "center", gap: 2, mb: 6,
          animation: `${slideIn} 0.6s ease-out both`,
        }}>
          <Box sx={{
            width: 40, height: 2,
            background: "linear-gradient(90deg, #667eea, #764ba2)",
            borderRadius: 2,
          }} />
          <Typography sx={{
            fontFamily: '"Space Mono", "Courier New", monospace',
            fontSize: "0.78rem",
            letterSpacing: "0.25em",
            color: "#667eea",
            textTransform: "uppercase",
            fontWeight: 700,
          }}>
            À Propos De Moi
          </Typography>
        </Box>

        {/* ── Main heading ── */}
        <Box sx={{ maxWidth: { xs: "100%", md: "65%" }, mb: 8 }}>
          <Typography
            variant="h1"
            sx={{
              fontFamily: '"Playfair Display", Georgia, serif',
              fontWeight: 900,
              fontSize: { xs: "2.8rem", sm: "3.8rem", md: "5rem" },
              lineHeight: 1.05,
              color: "#f0f0f8",
              mb: 0,
              animation: `${fadeUp} 0.7s ease-out 0.1s both`,
            }}
          >
            Développeuse
          </Typography>
          <Typography
            variant="h1"
            sx={{
              fontFamily: '"Playfair Display", Georgia, serif',
              fontWeight: 900,
              fontStyle: "italic",
              fontSize: { xs: "2.8rem", sm: "3.8rem", md: "5rem" },
              lineHeight: 1.05,
              background: "linear-gradient(135deg, #667eea 0%, #a78bfa 60%, #764ba2 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              animation: `${fadeUp} 0.7s ease-out 0.2s both`,
            }}
          >
            Passionnée
          </Typography>

          {/* Animated underline */}
          <Box sx={{
            height: "3px",
            background: "linear-gradient(90deg, #667eea, #764ba2)",
            borderRadius: 2,
            mt: 3,
            animation: `${expandWidth} 0.9s ease-out 0.5s both`,
          }} />
        </Box>

        {/* ── Two-column text layout ── */}
        <Box sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          gap: { xs: 4, md: 6 },
          mb: 8,
          animation: `${fadeUp} 0.7s ease-out 0.3s both`,
        }}>
          {/* Left column */}
          <Box sx={{
            borderLeft: "2px solid rgba(102,126,234,0.3)",
            pl: 3,
          }}>
            <Typography sx={{
              fontFamily: '"EB Garamond", Georgia, serif',
              fontSize: { xs: "1.1rem", md: "1.2rem" },
              lineHeight: 1.85,
              color: "rgba(220,220,240,0.75)",
            }}>
              Étudiante à <Box component="span" sx={{ color: "#a78bfa", fontWeight: 600 }}>EPITECH</Box>,
              je développe mes compétences en développement web full-stack, DevOps et cloud.
            </Typography>
          </Box>

          {/* Right column */}
          <Box>
            <Typography sx={{
              fontFamily: '"EB Garamond", Georgia, serif',
              fontSize: { xs: "1.1rem", md: "1.2rem" },
              lineHeight: 1.85,
              color: "rgba(220,220,240,0.65)",
            }}>
              Ma curiosité et ma soif d'apprendre me poussent à explorer continuellement
              de nouvelles technologies, à relever les premiers défis et à engager ma
              créativité dans des projets qui me permettent de grandir chaque jour.
            </Typography>
          </Box>
        </Box>

        {/* ── Traits chips ── */}
        <Box sx={{
          display: "flex",
          gap: { xs: 1.5, sm: 2 },
          flexWrap: "wrap",
        }}>
          {traits.map(({ label, icon, delay }) => (
            <Chip
              key={label}
              icon={icon}
              label={label}
              sx={{
                animation: `${fadeUp} 0.5s ease-out ${delay} both`,
                fontFamily: '"Space Mono", "Courier New", monospace',
                fontSize: "0.82rem",
                fontWeight: 600,
                letterSpacing: "0.04em",
                color: "#c4b5fd",
                borderColor: "rgba(102,126,234,0.35)",
                backgroundColor: "rgba(102,126,234,0.08)",
                backdropFilter: "blur(6px)",
                px: 1,
                py: 0.5,
                height: "auto",
                "& .MuiChip-label": { py: 0.75 },
                "& .MuiChip-icon": { color: "#667eea" },
                transition: "all 0.3s ease",
                "&:hover": {
                  backgroundColor: "rgba(102,126,234,0.18)",
                  borderColor: "#667eea",
                  transform: "translateY(-3px)",
                  boxShadow: "0 8px 24px rgba(102,126,234,0.25)",
                },
              }}
              variant="outlined"
            />
          ))}
        </Box>

        {/* Bottom decorative stats row */}
        <Box sx={{
          mt: 10,
          pt: 6,
          borderTop: "1px solid rgba(255,255,255,0.06)",
          display: "grid",
          gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(3, 1fr)" },
          gap: 4,
          animation: `${fadeUp} 0.7s ease-out 0.9s both`,
        }}>
          {[
            { value: "EPITECH", label: "École" },
            { value: "Full-Stack", label: "Spécialité" },
            { value: "DevOps · Cloud", label: "Spécialités" },
          ].map(({ value, label }) => (
            <Box key={label}>
              <Typography sx={{
                fontFamily: '"Playfair Display", Georgia, serif',
                fontSize: { xs: "1.3rem", md: "1.6rem" },
                fontWeight: 700,
                color: "#f0f0f8",
                mb: 0.5,
              }}>
                {value}
              </Typography>
              <Typography sx={{
                fontFamily: '"Space Mono", "Courier New", monospace',
                fontSize: "0.72rem",
                letterSpacing: "0.18em",
                color: "rgba(180,180,210,0.45)",
                textTransform: "uppercase",
              }}>
                {label}
              </Typography>
            </Box>
          ))}
        </Box>

      </Container>
    </Box>
  );
}

export default About;
