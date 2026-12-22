import { describe, expect, it } from "vitest";
import { execShell } from "./exec";

describe("execShell", () => {
	it("doesn't kill commands that print more than 1 MiB", async () => {
		await expect(
			execShell(`node -e "process.stdout.write('x'.repeat(2 * 1024 * 1024))"`, {
				silent: true,
			}),
		).resolves.toBe(0);
	});

	it("rejects with the exit code when a command fails", async () => {
		await expect(
			execShell(`node -e "process.exit(3)"`, { silent: true }),
		).rejects.toThrow("Process failed with exit code 3");
	});
});
