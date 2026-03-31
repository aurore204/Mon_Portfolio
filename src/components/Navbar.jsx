import { AppBar, Toolbar, Button, Box, Typography, IconButton, Drawer, List, ListItem, ListItemButton } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import DownloadIcon from "@mui/icons-material/Download";
import { useState } from "react";
import { keyframes } from "@emotion/react";

const slideDown = keyframes`
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const underlineHover = keyframes`
  from {
    width: 0;
  }
  to {
    width: 100%;
  }
`;

const pulse = keyframes`
  0%, 100% {
    box-shadow: 0 0 0 0 rgba(102, 126, 234, 0.7);
  }
  50% {
    box-shadow: 0 0 0 8px rgba(102, 126, 234, 0);
  }
`;

function Navbar() {
  const navItems = [
    { label: "À propos", href: "#Apropos" },
    { label: "Expérience", href: "#experience" },
    { label: "Formation", href: "#formation" },
    { label: "Compétences", href: "#competences" },
    { label: "Projets", href: "#projets" },
    { label: "Contact", href: "#contact" },
  ];

  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: "center", p: 2 }}>
      <Typography variant="h6" sx={{ my: 2, fontWeight: 700 }}>
        MA.NK
      </Typography>
      <List>
        {navItems.map((item) => (
          <ListItem key={item.label} disablePadding>
            <ListItemButton href={item.href} sx={{ textAlign: "center" }}>
              {item.label}
            </ListItemButton>
          </ListItem>
        ))}
        <ListItem disablePadding>
          <ListItemButton
            href="/CV.pdf"
            download
            sx={{ textAlign: "center", mt: 1, background: "transparent", color: "white" }}
          >
            CV
          </ListItemButton>
        </ListItem>
      </List>
    </Box>
  );

  return (
    <AppBar position="sticky" sx={{
      backgroundColor: "rgba(30, 10, 60, 0.15)",
      backdropFilter: "blur(15px)",
      boxShadow: "0 2px 20px rgba(0,0,0,0.05)",
      animation: `${slideDown} 0.6s ease-out`,
      border: "1px solid rgba(167, 139, 250, 0.2)",
    }}>
      <Toolbar sx={{ display: "relative", justifyContent: "space-between", fontFamily: "Inter, sans-serif" }}>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontSize: "1.3rem",
            letterSpacing: "0.05em",
          }}
        >
          MA.NK
        </Typography>

        {/* Menu desktop */}
        <Box sx={{ display: { xs: "none", md: "flex" }, gap: 2 }}>
          {navItems.map((item) => (
            <Button
              key={item.label}
              href={item.href}
              sx={{
                color: "rgba(255, 255, 255, 0.8)",
                fontFamily: "Inter, sans-serif",
                fontWeight: 600,
                fontSize: "0.95rem",
                position: "relative",
                textTransform: "none",
                transition: "all 0.3s ease",
                letterSpacing: "0.5px",
                "&::after": {
                  content: '""',
                  position: "absolute",
                  bottom: -5,
                  left: 0,
                  width: 0,
                  height: "2px",
                  background: "linear-gradient(90deg, #667eea 0%, #764ba2 100%)",
                  transition: "width 0.3s ease",
                },
                "&:hover": {
                  color: "white",
                  "&::after": {
                    width: "100%",
                  },
                },
              }}
            >
              {item.label}
            </Button>
          ))}
          <Button
            variant="contained"
            href="/CV.pdf"
            download
            startIcon={<DownloadIcon />}
            sx={{
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "white",
              fontWeight: 700,
              fontFamily: "Inter, sans-serif",
              textTransform: "none",
              borderRadius: "25px",
              padding: "8px 24px",
              animation: `${pulse} 2s infinite`,
              transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
              "&:hover": {
                background: "linear-gradient(135deg, #5568d3 0%, #6a3f8f 100%)",
                transform: "translateY(-3px) scale(1.05)",
                boxShadow: "0 10px 30px rgba(102, 126, 234, 0.6)",
              },
              "&:active": {
                transform: "translateY(-1px) scale(0.98)",
              },
            }}
          >
            CV
          </Button>
        </Box>

        {/* Menu mobile */}
        <IconButton
          color="inherit"
          edge="end"
          onClick={handleDrawerToggle}
          sx={{
            display: { xs: "block", md: "none" },
            color: "rgba(255, 255, 255, 0.8)",
            transition: "all 0.3s ease",
            "&:hover": {
              color: "white",
            },
          }}
        >
          <MenuIcon />
        </IconButton>
      </Toolbar>

      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        sx={{ "& .MuiDrawer-paper": { width: "250px" } }}
      >
        {drawer}
      </Drawer>
    </AppBar>
  );
}

export default Navbar;
