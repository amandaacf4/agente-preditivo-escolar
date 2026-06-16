"use client";

import AddRoundedIcon from "@mui/icons-material/AddRounded";
import ArrowUpwardRoundedIcon from "@mui/icons-material/ArrowUpwardRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import HistoryRoundedIcon from "@mui/icons-material/HistoryRounded";
import {
  Box,
  Button,
  IconButton,
  InputBase,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Typography,
} from "@mui/material";

const historyItems = [
  "Previsão de notas - Turma 9A",
  "Análise de evasão escolar",
  "Desempenho em matemática",
];

export default function Home() {
  const handleSend = () => {
    alert("Ainda não implementado");
  };

  return (
    <Box
      component="main"
      sx={{
        minHeight: "100vh",
        bgcolor: "background.default",
        color: "text.primary",
        display: "flex",
      }}
    >
      <Box
        component="aside"
        sx={{
          width: { xs: "100%", md: 275 },
          height: { xs: "auto", md: "100vh" },
          position: { xs: "fixed", md: "fixed" },
          top: 0,
          left: 0,
          zIndex: 10,
          bgcolor: "background.paper",
          borderRight: { xs: "none", md: "1px solid" },
          borderBottom: { xs: "1px solid", md: "none" },
          borderColor: "divider",
          px: 2,
          py: 2,
        }}
      >
        <Button
          fullWidth
          variant="contained"
          startIcon={<AddRoundedIcon />}
          sx={{
            height: 46,
            justifyContent: "flex-start",
            borderRadius: 2,
            bgcolor: "rgba(36, 208, 174, 0.14)",
            color: "primary.main",
            boxShadow: "none",
            border: "1px solid rgba(36, 208, 174, 0.24)",
            "&:hover": {
              bgcolor: "rgba(36, 208, 174, 0.2)",
              boxShadow: "none",
            },
          }}
        >
          Nova Consulta
        </Button>

        <Box sx={{ mt: 3 }}>
          <Typography
            variant="overline"
            sx={{
              display: "block",
              mb: 1,
              color: "text.secondary",
              letterSpacing: 0,
              fontWeight: 700,
            }}
          >
            Histórico
          </Typography>

          <List disablePadding sx={{ display: { xs: "none", sm: "block" } }}>
            {historyItems.map((item) => (
              <ListItemButton
                key={item}
                sx={{
                  minHeight: 42,
                  borderRadius: 2,
                  px: 1.25,
                  color: "text.secondary",
                  "&:hover": {
                    bgcolor: "rgba(255, 255, 255, 0.05)",
                    color: "text.primary",
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: 32, color: "inherit" }}>
                  <HistoryRoundedIcon fontSize="small" />
                </ListItemIcon>
                <ListItemText
                  primary={item}
                  primaryTypographyProps={{
                    fontSize: 14,
                    noWrap: true,
                  }}
                />
              </ListItemButton>
            ))}
          </List>
        </Box>
      </Box>

      <Box
        sx={{
          flex: 1,
          ml: { xs: 0, md: "275px" },
          pt: { xs: 184, sm: 220, md: 0 },
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          px: { xs: 2, sm: 4 },
          pb: { xs: 17, sm: 16 },
        }}
      >
        <Stack
          spacing={3}
          alignItems="center"
          textAlign="center"
          sx={{
            width: "100%",
            maxWidth: 780,
            mt: { xs: -6, md: -10 },
          }}
        >
          <Box
            aria-hidden
            sx={{
              width: 76,
              height: 76,
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              bgcolor: "rgba(36, 208, 174, 0.12)",
              border: "1px solid rgba(36, 208, 174, 0.32)",
              boxShadow: "0 0 42px rgba(36, 208, 174, 0.16)",
              color: "primary.main",
            }}
          >
            <AutoAwesomeRoundedIcon sx={{ fontSize: 36 }} />
          </Box>

          <Typography
            component="h1"
            variant="h1"
            sx={{
              maxWidth: 820,
              fontSize: { xs: 31, sm: 42, md: 50 },
              lineHeight: 1.12,
            }}
          >
            Olá! Sou um Agente Preditivo Especialista em Desempenho Escolar.
          </Typography>

          <Typography
            sx={{
              color: "text.secondary",
              fontSize: { xs: 16, sm: 18 },
            }}
          >
            Faça uma pergunta para começar a análise.
          </Typography>
        </Stack>
      </Box>

      <Box
        sx={{
          position: "fixed",
          left: { xs: 16, md: "calc(275px + 32px)" },
          right: { xs: 16, md: 32 },
          bottom: 18,
          zIndex: 20,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 1.5,
        }}
      >
        <Box
          sx={{
            width: "100%",
            maxWidth: 900,
            minHeight: 64,
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            borderRadius: 999,
            px: { xs: 2, sm: 2.5 },
            py: 1,
            bgcolor: "#1b1f22",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            boxShadow: "0 18px 60px rgba(0, 0, 0, 0.35)",
          }}
        >
          <InputBase
            fullWidth
            placeholder="Pergunte ao agente preditivo..."
            inputProps={{ "aria-label": "Pergunte ao agente preditivo" }}
            sx={{
              color: "text.primary",
              fontSize: { xs: 15, sm: 16 },
              "& .MuiInputBase-input::placeholder": {
                color: "text.secondary",
                opacity: 1,
              },
            }}
          />

          <IconButton
            aria-label="Enviar pergunta"
            onClick={handleSend}
            sx={{
              width: 46,
              height: 46,
              flex: "0 0 auto",
              bgcolor: "primary.main",
              color: "#06201b",
              "&:hover": {
                bgcolor: "#4adeca",
              },
            }}
          >
            <ArrowUpwardRoundedIcon />
          </IconButton>
        </Box>

        <Typography
          variant="caption"
          sx={{
            color: "text.secondary",
            textAlign: "center",
            px: 2,
          }}
        >
          O agente pode cometer erros. Considere verificar informações
          importantes.
        </Typography>
      </Box>
    </Box>
  );
}
