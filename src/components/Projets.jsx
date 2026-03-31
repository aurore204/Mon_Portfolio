import { Box, Typography, Button, Container, Chip } from "@mui/material";
import { keyframes } from "@emotion/react";
import { useState, useEffect, useCallback } from "react";
import GitHubIcon from "@mui/icons-material/GitHub";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import CloseIcon from "@mui/icons-material/Close";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import j1 from "../assets/jenkins1.png";
import j2 from "../assets/jenkins2.png";

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(32px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
`;

const shimmer = keyframes`
  0% { background-position: 0% center; }
  100% { background-position: 200% center; }
`;

const fadeIn = keyframes`
  from { opacity: 0; }
  to   { opacity: 1; }
`;

const projectData = [
  {
    number: "01",
    title: "Instance Jenkins",
    category: "DevOps",
    description:
      "Déploiement automatisé d'une forge CI/CD complète avec pipelines build, test et déploiement, sécurisation des accès et configuration as code.",
    technologies: ["Docker", "Jenkins", "JCasC", "Linux"],
    github: "https://github.com/aurore204/Instance-Jenkins.git",
    gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    glowColor: "#667eea",
    size: "large",
    images: [j1, j2],
  },
  {
    number: "02",
    title: "JBoard",
    category: "Web Development",
    description:
      "Plateforme de recherche d'emploi avec gestion CRUD des offres et candidatures.",
    technologies: ["Python", "Django", "HTML", "CSS"],
    github: "https://github.com/aurore204/jboard-app.git",
    gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    glowColor: "#f093fb",
    size: "small",
  },
  {
    number: "03",
    title: "Jeu 2D PACMAN",
    category: "Fullstack Dev",
    description:
      "Jeu Pacman en Java avec interface graphique, design patterns et tests unitaires JUnit.",
    technologies: ["Java", "Swing", "JUnit"],
    github: "https://github.com/aurore204/Jeu-2D-PACMAN.git",
    gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    glowColor: "#4facfe",
    size: "small",
    // Ajoute ici tes images Pacman si tu en as :
    // images: [pacman1, pacman2],
  },
];

// ─── Lightbox ───────────────────────────────────────────────────────────────
function Lightbox({ images, startIndex, onClose, gradient, glowColor }) {
  const [current, setCurrent] = useState(startIndex);

  const prev = useCallback(() =>
    setCurrent((c) => (c - 1 + images.length) % images.length), [images.length]);

  const next = useCallback(() =>
    setCurrent((c) => (c + 1) % images.length), [images.length]);

  useEffect(() => {
    const handler = (e) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [prev, next, onClose]);

  return (
    <Box
      onClick={onClose}
      sx={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        backgroundColor: "rgba(0,0,0,0.92)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        animation: `${fadeIn} 0.2s ease`,
      }}
    >
      {/* Fermer */}
      <Box
        onClick={(e) => e.stopPropagation()}
        sx={{
          position: "absolute",
          top: 16,
          right: 16,
          cursor: "pointer",
          color: "rgba(255,255,255,0.6)",
          "&:hover": { color: "#fff" },
          transition: "color 0.2s",
          zIndex: 1,
        }}
        onClick={onClose}
      >
        <CloseIcon sx={{ fontSize: "2rem" }} />
      </Box>

      {/* Contenu */}
      <Box
        onClick={(e) => e.stopPropagation()}
        sx={{
          width: "90vw",
          maxWidth: "1100px",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 3,
        }}
      >
        {/* Image */}
        <Box
          component="img"
          src={images[current]}
          alt={`slide-${current}`}
          sx={{
            width: "100%",
            maxHeight: "75vh",
            objectFit: "contain",
            borderRadius: "16px",
            border: `1px solid ${glowColor}44`,
            boxShadow: `0 0 60px ${glowColor}22`,
            transition: "opacity 0.3s ease",
          }}
        />

        {/* Flèches (uniquement si plusieurs images) */}
        {images.length > 1 && (
          <>
            <Box
              onClick={prev}
              sx={{
                position: "absolute",
                left: -56,
                top: "50%",
                transform: "translateY(-50%)",
                cursor: "pointer",
                color: "rgba(255,255,255,0.5)",
                "&:hover": { color: "#fff" },
                transition: "color 0.2s",
              }}
            >
              <ChevronLeftIcon sx={{ fontSize: "3rem" }} />
            </Box>
            <Box
              onClick={next}
              sx={{
                position: "absolute",
                right: -56,
                top: "50%",
                transform: "translateY(-50%)",
                cursor: "pointer",
                color: "rgba(255,255,255,0.5)",
                "&:hover": { color: "#fff" },
                transition: "color 0.2s",
              }}
            >
              <ChevronRightIcon sx={{ fontSize: "3rem" }} />
            </Box>
          </>
        )}

        {/* Points indicateurs */}
        {images.length > 1 && (
          <Box sx={{ display: "flex", gap: 1 }}>
            {images.map((_, i) => (
              <Box
                key={i}
                onClick={() => setCurrent(i)}
                sx={{
                  width: i === current ? 20 : 8,
                  height: 8,
                  borderRadius: "4px",
                  backgroundColor: i === current ? glowColor : "rgba(255,255,255,0.25)",
                  cursor: "pointer",
                  transition: "all 0.25s ease",
                }}
              />
            ))}
          </Box>
        )}

        {/* Compteur */}
        <Typography
          sx={{
            fontFamily: "'DM Mono', monospace",
            fontSize: "0.7rem",
            letterSpacing: "0.15em",
            color: "rgba(255,255,255,0.3)",
          }}
        >
          {current + 1} / {images.length}
        </Typography>
      </Box>
    </Box>
  );
}

// ─── ProjectCard ─────────────────────────────────────────────────────────────
function ProjectCard({ project, index }) {
  const isLarge = project.size === "large";
  const hasImages = project.images && project.images.length > 0;
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const openLightbox = (i = 0) => {
    if (!hasImages) return;
    setLightboxIndex(i);
    setLightboxOpen(true);
  };

  return (
    <>
      {lightboxOpen && (
        <Lightbox
          images={project.images}
          startIndex={lightboxIndex}
          onClose={() => setLightboxOpen(false)}
          gradient={project.gradient}
          glowColor={project.glowColor}
        />
      )}

      <Box
        onClick={() => openLightbox(0)}
        sx={{
          borderRadius: "20px",
          border: "1px solid rgba(255,255,255,0.08)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          backgroundColor: "rgba(255,255,255,0.04)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          cursor: hasImages ? "pointer" : "default",
          transition: "all 0.4s cubic-bezier(0.23, 1, 0.32, 1)",
          position: "relative",
          gridColumn: { xs: "span 1", md: isLarge ? "span 2" : "span 1" },
          animation: `${fadeUp} 0.6s ease-out ${index * 0.12}s both`,
          "&:hover": {
            transform: "translateY(-8px) scale(1.01)",
            border: `1px solid ${project.glowColor}55`,
            boxShadow: `0 30px 80px rgba(0,0,0,0.6), 0 0 40px ${project.glowColor}22`,
            "& .card-orb": { opacity: 0.3 },
            "& .github-btn": {
              borderColor: project.glowColor + "99",
              color: project.glowColor,
              backgroundColor: project.glowColor + "11",
            },
            "& .card-title": {
              backgroundSize: "200% auto",
              animation: `${shimmer} 2s linear infinite`,
            },
          },
        }}
      >
        {/* Ambient orb */}
        <Box
          className="card-orb"
          sx={{
            position: "absolute",
            width: isLarge ? "380px" : "200px",
            height: isLarge ? "380px" : "200px",
            borderRadius: "50%",
            background: project.gradient,
            filter: "blur(70px)",
            opacity: 0.1,
            top: isLarge ? "-80px" : "-50px",
            right: isLarge ? "-80px" : "-50px",
            transition: "opacity 0.4s ease",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        {/* Aperçu miniature (remplace l'ancien scrollable) */}
        {hasImages && (
          <Box
            sx={{
              position: "relative",
              width: "100%",
              height: isLarge ? "180px" : "130px",
              overflow: "hidden",
            }}
          >
            <Box
              component="img"
              src={project.images[0]}
              alt="preview"
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                opacity: 0.7,
                transition: "opacity 0.3s, transform 0.4s",
                "&:hover": { opacity: 0.9, transform: "scale(1.03)" },
              }}
            />
            {project.images.length > 1 && (
              <Box
                sx={{
                  position: "absolute",
                  bottom: 8,
                  right: 10,
                  px: 1,
                  py: 0.3,
                  borderRadius: "6px",
                  backgroundColor: "rgba(0,0,0,0.55)",
                  backdropFilter: "blur(6px)",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "'DM Mono', monospace",
                    fontSize: "0.6rem",
                    color: "rgba(255,255,255,0.7)",
                    letterSpacing: "0.1em",
                  }}
                >
                  +{project.images.length - 1} photo{project.images.length > 2 ? "s" : ""}
                </Typography>
              </Box>
            )}
            {/* hint "cliquer pour voir" */}
            <Box
              sx={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                opacity: 0,
                transition: "opacity 0.3s",
                "&:hover": { opacity: 1 },
                background: "rgba(0,0,0,0.35)",
              }}
            >
              <Typography
                sx={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: "0.65rem",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "#fff",
                }}
              >
                Voir les images
              </Typography>
            </Box>
          </Box>
        )}

        {/* Gradient top bar */}
        <Box
          sx={{
            height: "2px",
            background: project.gradient,
            flexShrink: 0,
            position: "relative",
            zIndex: 1,
          }}
        />

        <Box
          sx={{
            p: isLarge ? 5 : 3.5,
            flexGrow: 1,
            display: "flex",
            flexDirection: "column",
            position: "relative",
            zIndex: 1,
          }}
        >
          {/* Header */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              mb: isLarge ? 4 : 3,
            }}
          >
            <Typography
              sx={{
                fontFamily: "'DM Mono', monospace",
                fontSize: isLarge ? "3.5rem" : "2rem",
                fontWeight: 300,
                color: "rgba(255,255,255,0.05)",
                lineHeight: 1,
                userSelect: "none",
              }}
            >
              {project.number}
            </Typography>
            <Box
              sx={{
                px: 1.5,
                py: 0.5,
                borderRadius: "20px",
                border: `1px solid ${project.glowColor}44`,
                backgroundColor: project.glowColor + "15",
              }}
            >
              <Typography
                sx={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: "0.62rem",
                  fontWeight: 500,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: project.glowColor,
                }}
              >
                {project.category}
              </Typography>
            </Box>
          </Box>

          {isLarge && (
            <Box
              sx={{
                width: 52,
                height: 52,
                borderRadius: "14px",
                background: project.gradient,
                mb: 3,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                animation: `${float} 4s ease-in-out infinite`,
                boxShadow: `0 8px 24px ${project.glowColor}44`,
              }}
            >
              <GitHubIcon sx={{ color: "white", fontSize: "1.4rem" }} />
            </Box>
          )}

          <Typography
            className="card-title"
            sx={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: isLarge ? "2.4rem" : "1.35rem",
              lineHeight: 1.1,
              mb: 2,
              letterSpacing: "-0.02em",
              background: `linear-gradient(90deg, #fff 0%, ${project.glowColor} 50%, #fff 100%)`,
              backgroundSize: "100% auto",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            {project.title}
          </Typography>

          <Typography
            sx={{
              color: "rgba(255,255,255,0.4)",
              fontSize: isLarge ? "1rem" : "0.83rem",
              lineHeight: 1.75,
              mb: "auto",
              pb: 3,
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            {project.description}
          </Typography>

          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 3 }}>
            {project.technologies.map((tech) => (
              <Chip
                key={tech}
                label={tech}
                size="small"
                sx={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: "0.65rem",
                  backgroundColor: "rgba(255,255,255,0.05)",
                  color: "rgba(255,255,255,0.5)",
                  border: "1px solid rgba(255,255,255,0.09)",
                  borderRadius: "4px",
                  height: "22px",
                }}
              />
            ))}
          </Box>

          <Button
            className="github-btn"
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()} // ← évite d'ouvrir le lightbox en cliquant "Voir le projet"
            endIcon={<ArrowOutwardIcon sx={{ fontSize: "0.85rem !important" }} />}
            sx={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "0.72rem",
              fontWeight: 500,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.35)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "8px",
              py: 1.2,
              px: 2.5,
              alignSelf: "flex-start",
              transition: "all 0.25s ease",
            }}
          >
            Voir le projet
          </Button>
        </Box>
      </Box>
    </>
  );
}

// ─── Projects (inchangé) ─────────────────────────────────────────────────────
function Projects() {
  return (
    <Box
      id="projets"
      sx={{
        py: { xs: 10, md: 16 },
        background:
          "radial-gradient(ellipse at 20% 50%, #0d0d1a 0%, #050508 60%, #0a0a12 100%)",
        width: "100%",
        position: "relative",
        overflow: "hidden",
        "&::before": {
          content: '""',
          position: "absolute",
          width: "700px",
          height: "700px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(102,126,234,0.06) 0%, transparent 70%)",
          top: "-200px",
          left: "-250px",
          pointerEvents: "none",
        },
        "&::after": {
          content: '""',
          position: "absolute",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(240,147,251,0.05) 0%, transparent 70%)",
          bottom: "-100px",
          right: "-150px",
          pointerEvents: "none",
        },
      }}
    >
      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            mb: { xs: 8, md: 10 },
            flexWrap: "wrap",
            gap: 4,
          }}
        >
          <Box>
            <Typography
              sx={{
                fontFamily: "'DM Mono', monospace",
                fontSize: "0.68rem",
                letterSpacing: "0.25em",
                color: "rgba(255,255,255,0.22)",
                textTransform: "uppercase",
                mb: 1.5,
              }}
            >
              — Portfolio
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 800,
                color: "#fff",
                fontSize: { xs: "2.8rem", md: "4rem" },
                lineHeight: 1,
                letterSpacing: "-0.03em",
              }}
            >
              Projets{" "}
              <Box
                component="span"
                sx={{
                  background:
                    "linear-gradient(90deg, #667eea, #f093fb, #4facfe)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                sélectionnés
              </Box>
            </Typography>
          </Box>

          <Button
            href="https://github.com/aurore204"
            target="_blank"
            startIcon={<GitHubIcon />}
            sx={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "0.75rem",
              fontWeight: 500,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.45)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "10px",
              px: 3,
              py: 1.5,
              backdropFilter: "blur(10px)",
              transition: "all 0.25s ease",
              "&:hover": {
                color: "#fff",
                borderColor: "rgba(255,255,255,0.28)",
                backgroundColor: "rgba(255,255,255,0.05)",
              },
            }}
          >
            Tout sur GitHub
          </Button>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
            gridAutoRows: { md: "minmax(200px, auto)" },
            gap: 3,
          }}
        >
          {projectData.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </Box>
      </Container>
    </Box>
  );
}

export default Projects;