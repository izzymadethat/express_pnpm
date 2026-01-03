import { execSync } from "node:child_process";
import path from "node:path";
import fs from "fs-extra";

// Build from tsconfig.json
const tsconfigPath = path.resolve(__dirname, "../../tsconfig.production.json");
const outDir = path.resolve(__dirname, "../../dist");

function build() {
	try {
		console.log("Starting build process...");
		// Clean the output directory
		fs.removeSync(outDir);
		console.log(`Cleaned output directory: ${outDir}`);

		// Compile TypeScript files
		execSync(`tsc --project ${tsconfigPath}`, { stdio: "inherit" });
		console.log("TypeScript compilation completed.");

		// Copy static assets if any
		const staticDir = path.resolve(__dirname, "../public");
		if (fs.existsSync(staticDir)) {
			fs.copySync(staticDir, path.join(outDir, "public"));
			console.log("Copied static assets.");
		}

		console.log("Build process completed successfully.");
	} catch (error) {
		console.error("Build process failed:", error);
		process.exit(1);
	}
}

build();
