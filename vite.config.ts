import cloudflare from "@cloudflare/oxlint-config/vite-plus";
import { defineConfig } from "vite-plus";

export default defineConfig({
	fmt: {
		printWidth: 80,
		singleQuote: false,
		semi: true,
		useTabs: true,
		sortPackageJson: false,
		ignorePatterns: ["pnpm-lock.yaml"],
	},
	lint: {
		extends: [cloudflare],
		env: cloudflare.env,
		jsPlugins: [
			...(cloudflare.jsPlugins ?? []),
			{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" },
		],
		// The fixtures are standalone projects with their own dependencies.
		ignorePatterns: [...cloudflare.ignorePatterns, "src/test/fixtures/**"],
		rules: {
			"vite-plus/prefer-vite-plus-imports": "error",

			// Style only. `catch (error)` would also shadow the `error` log helper.
			"typescript/array-type": "off",
			"unicorn/catch-error-name": "off",

			// `node:path` and the modules that tests spy on are imported as namespaces.
			"import/no-namespace": "off",
		},
		overrides: [
			{
				// Captured request bodies are untyped JSON.
				files: ["src/**/*.spec.ts"],
				rules: {
					"quality/no-unsafe-dictionary-type": "off",
					"typescript/no-unsafe-type-assertion": "off",
				},
			},
		],
	},
});
