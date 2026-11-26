import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import fs from "fs";

// https://vite.dev/config/
export default defineConfig(({ command }) => {
  const config = {
    plugins: [react()],
  };

  if (command === "serve") {
    try {
      config.server = {
        https: {
          key: fs.readFileSync("./localhost-key.pem"),
          cert: fs.readFileSync("./localhost.pem"),
        },
        port: 5173,
      };
    } catch (e) {
      console.warn(
        "Arquivos de certificado HTTPS (localhost.pem, localhost-key.pem) não encontrados. Servidor rodando em HTTP."
      );
    }
  }
  return config;
});
