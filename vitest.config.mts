import { defineConfig } from "vitest/config";

export default defineConfig({
  // Para que las pruebas entiendan el atajo "@/" igual que Next
  resolve: { tsconfigPaths: true },
});
