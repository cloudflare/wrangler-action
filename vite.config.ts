import cloudflare from "@cloudflare/oxlint-config/vite-plus";
import { defineConfig } from "vite-plus";

/** Marks license notices in `//` comments as `//!`, which the bundler keeps. */
const keepLicenseComments = {
	name: "keep-license-comments",
	transform: (code: string) =>
		code.replaceAll(/(?:^[ \t]*\/\/(?!!).*\n)+/gm, (comment) =>
			/copyright|licen[cs]e/i.test(comment)
				? comment.replaceAll(/^([ \t]*\/\/)/gm, "$1!")
				: comment,
		),
};

export default defineConfig({
	// The action runs without an install, so `dist/index.mjs` contains everything.
	pack: {
		entry: "src/index.ts",
		format: "esm",
		platform: "node",
		target: "node24",
		dts: false,
		deps: { alwaysBundle: [/./], onlyBundle: false },
		plugins: [keepLicenseComments],
	},
	fmt: {
		printWidth: 80,
		singleQuote: false,
		semi: true,
		useTabs: true,
		sortPackageJson: false,
		// `changeset version` writes code blocks that Oxfmt formats differently.
		ignorePatterns: ["pnpm-lock.yaml", "**/CHANGELOG.md"],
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
