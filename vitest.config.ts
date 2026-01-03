import { defineConfig } from "vitest/config";

export default defineConfig({
	test: {
		globals: true,
		environment: "node",
		setupFiles: "./tests/setup.ts",
		coverage: {
			reporter: ["text", "json", "html"],
			exclude: [
				"tests/**",
				"src/scripts/**",
				"src/constants/**",
				"src/util/route-errors.ts",
			],
		},
	},
});
