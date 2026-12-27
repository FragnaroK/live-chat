import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import tsconfigPaths from 'vite-tsconfig-paths'

export default defineConfig({
	plugins: [react(), tsconfigPaths()],
	server: {
		// port: 5000 // Just needed if CORS needs to be tested
	},
	preview: {
		port: 5173
	},
	assetsInclude: [
		"**/*.md"
	]
});

