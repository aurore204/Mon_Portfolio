import { Box, Typography, Container, IconButton, Divider } from "@mui/material";
import { keyframes } from "@emotion/react";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";
import EmailIcon from "@mui/icons-material/Email";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";

const float = keyframes`
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
`;

const glow = keyframes`
  0%, 100% {
    box-shadow: 0 0 10px rgba(102, 126, 234, 0.3);
  }
  50% {
    box-shadow: 0 0 20px rgba(102, 126, 234, 0.6);
  }
`;

function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <Box
            component="footer"
            sx={{
                py: 8,
                px: 2,
                mt: "auto",
                backgroundColor: "#0f0f23",
                background: "linear-gradient(135deg, #0f0f23 0%, #1a1a3a 100%)",
                color: "white",
                borderTop: "1px solid rgba(255, 215, 0, 0.1)",
                position: "relative",
            }}
        >
            <Container maxWidth="lg">
                <Box sx={{ mb: 6 }}>
                    {/* Socials Grid */}
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "center",
                            gap: 3,
                            mb: 6,
                        }}
                    >
                        <IconButton
                            href="https://linkedin.com/in/aurore-njimegne"
                            target="_blank"
                            rel="noopener noreferrer"
                            sx={{
                                width: 60,
                                height: 60,
                                background: "rgba(102, 126, 234, 0.1)",
                                border: "2px solid rgba(102, 126, 234, 0.3)",
                                color: "#667eea",
                                borderRadius: "12px",
                                transition: "all 0.3s ease",
                                "&:hover": {
                                    background: "rgba(102, 126, 234, 0.2)",
                                    border: "2px solid rgba(102, 126, 234, 0.6)",
                                    transform: "translateY(-8px)",
                                    boxShadow: "0 15px 30px rgba(102, 126, 234, 0.2)",
                                },
                            }}
                        >
                            <LinkedInIcon sx={{ fontSize: "1.8rem" }} />
                        </IconButton>

                        <IconButton
                            href="https://github.com/aurore204"
                            target="_blank"
                            rel="noopener noreferrer"
                            sx={{
                                width: 60,
                                height: 60,
                                background: "rgba(255, 255, 255, 0.05)",
                                border: "2px solid rgba(255, 255, 255, 0.2)",
                                color: "white",
                                borderRadius: "12px",
                                transition: "all 0.3s ease",
                                "&:hover": {
                                    background: "rgba(255, 255, 255, 0.1)",
                                    border: "2px solid rgba(255, 255, 255, 0.4)",
                                    transform: "translateY(-8px)",
                                    boxShadow: "0 15px 30px rgba(255, 255, 255, 0.1)",
                                },
                            }}
                        >
                            <GitHubIcon sx={{ fontSize: "1.8rem" }} />
                        </IconButton>

                        <IconButton
                            href="mailto:aurorenjimegne@gmail.com"
                            sx={{
                                width: 60,
                                height: 60,
                                background: "rgba(255, 215, 0, 0.1)",
                                border: "2px solid rgba(255, 215, 0, 0.3)",
                                color: "#FFD700",
                                borderRadius: "12px",
                                transition: "all 0.3s ease",
                                "&:hover": {
                                    background: "rgba(255, 215, 0, 0.2)",
                                    border: "2px solid rgba(255, 215, 0, 0.6)",
                                    transform: "translateY(-8px)",
                                    boxShadow: "0 15px 30px rgba(255, 215, 0, 0.2)",
                                },
                            }}
                        >
                            <EmailIcon sx={{ fontSize: "1.8rem" }} />
                        </IconButton>
                    </Box>

                    <Divider
                        sx={{
                            borderColor: "rgba(255, 215, 0, 0.1)",
                            mb: 6,
                        }}
                    />

                    {/* Footer Content */}
                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
                            gap: 4,
                            mb: 6,
                        }}
                    >
                        {/* Brand */}
                        <Box>
                            <Typography
                                variant="h6"
                                sx={{
                                    fontWeight: 800,
                                    color: "white",
                                    mb: 2,
                                    fontSize: "1.3rem",
                                }}
                            >
                                Aurore Njimegne
                            </Typography>
                            <Typography
                                sx={{
                                    color: "rgba(200, 180, 255, 0.7)",
                                    fontSize: "0.95rem",
                                    lineHeight: 1.6,
                                }}
                            >
                                Devops & cloud. Créons quelque chose d'inoubliable ensemble.
                            </Typography>
                        </Box>

                        {/* Quick Links */}
                        <Box>
                            <Typography
                                sx={{
                                    fontWeight: 700,
                                    color: "#FFD700",
                                    mb: 2,
                                    fontSize: "0.9rem",
                                    letterSpacing: "0.1em",
                                    textTransform: "uppercase",
                                }}
                            >
                                Navigation
                            </Typography>
                            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                                {["À propos", "Projets", "Compétences", "Contact"].map((item) => (
                                    <Typography
                                        key={item}
                                        sx={{
                                            color: "rgba(200, 180, 255, 0.6)",
                                            cursor: "pointer",
                                            transition: "all 0.3s ease",
                                            fontSize: "0.95rem",
                                            "&:hover": {
                                                color: "#FFD700",
                                                transform: "translateX(5px)",
                                            },
                                        }}
                                    >
                                        {item}
                                    </Typography>
                                ))}
                            </Box>
                        </Box>

                        {/* Tech Stack */}
                        <Box>
                            <Typography
                                sx={{
                                    fontWeight: 700,
                                    color: "#667eea",
                                    mb: 2,
                                    fontSize: "0.9rem",
                                    letterSpacing: "0.1em",
                                    textTransform: "uppercase",
                                }}
                            >
                                Tech Stack
                            </Typography>
                            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5 }}>
                                {["React", "TypeScript", "Node.js", "MongoDB"].map((tech) => (
                                    <Box
                                        key={tech}
                                        sx={{
                                            px: 2,
                                            py: 0.8,
                                            borderRadius: "6px",
                                            background: "rgba(102, 126, 234, 0.1)",
                                            border: "1px solid rgba(102, 126, 234, 0.2)",
                                            color: "#667eea",
                                            fontSize: "0.85rem",
                                            fontWeight: 500,
                                        }}
                                    >
                                        {tech}
                                    </Box>
                                ))}
                            </Box>
                        </Box>
                    </Box>

                    <Divider
                        sx={{
                            borderColor: "rgba(255, 215, 0, 0.1)",
                            mb: 4,
                        }}
                    />
                </Box>

                {/* Bottom Section */}
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: { xs: "column", md: "row" },
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: 3,
                    }}
                >
                    <Typography
                        sx={{
                            color: "rgba(200, 180, 255, 0.5)",
                            fontSize: "0.9rem",
                            textAlign: { xs: "center", md: "left" },
                        }}
                    >
                        © {new Date().getFullYear()} Aurore Njimegne . Etudiante en EPITECH Paris  en recherche d'alternance en DevOps & cloud.
                    </Typography>

                    {/* Back to Top Button */}
                    <IconButton
                        onClick={scrollToTop}
                        sx={{
                            width: 50,
                            height: 50,
                            background: "linear-gradient(135deg, rgba(255, 215, 0, 0.2), rgba(102, 126, 234, 0.2))",
                            border: "2px solid rgba(255, 215, 0, 0.4)",
                            color: "#FFD700",
                            borderRadius: "10px",
                            transition: "all 0.3s ease",
                            animation: `${float} 3s ease-in-out infinite`,
                            "&:hover": {
                                background: "linear-gradient(135deg, rgba(255, 215, 0, 0.3), rgba(102, 126, 234, 0.3))",
                                border: "2px solid rgba(255, 215, 0, 0.7)",
                                animation: `${glow} 1s ease-in-out infinite`,
                                transform: "translateY(-4px)",
                            },
                        }}
                    >
                        <ArrowUpwardIcon />
                    </IconButton>
                </Box>
            </Container>
        </Box>
    );
}

export default Footer;
