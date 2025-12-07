import { describe, expect, it } from "bun:test";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

describe("Personalized CLI Configuration Verification", () => {
	it("should verify package.json configuration", async () => {
		// Read package.json to verify configuration
		const packageJson = await import("../../package.json");
		
		expect(packageJson.default.name).toBe("iv-ai-s.backlog");
		expect(packageJson.default.bin["ivai-backlog"]).toBe("scripts/cli.cjs");
		expect(packageJson.default.bin.backlog).toBeUndefined();
		
		// Check optional dependencies
		const optionalDeps = packageJson.default.optionalDependencies;
		expect(optionalDeps["iv-ai-s.backlog-darwin-arm64"]).toBeDefined();
		expect(optionalDeps["backlog.md-darwin-arm64"]).toBeUndefined();
	});

	it("should verify CLI source code has personalized branding", async () => {
		// Read the CLI source file
		const cliSource = await readFile("src/cli.ts", "utf8");
		
		// Verify personalized branding is present
		expect(cliSource).toContain("ivai-backlog");
		expect(cliSource).toContain("iv-ai-s.backlog");
		
		// Verify old branding is not present
		expect(cliSource).not.toContain("backlog.md");
		expect(cliSource).not.toContain('program.name("backlog")');
	});

	it("should verify splash screen has personalized branding", async () => {
		// Read the splash screen source file
		const splashSource = await readFile("src/ui/splash.ts", "utf8");
		
		// Verify personalized branding is present
		expect(splashSource).toContain("ivai-backlog init");
		expect(splashSource).toContain("ivai-backlog task create");
		expect(splashSource).toContain("ivai-backlog board");
		expect(splashSource).toContain("ivai-backlog browser");
		expect(splashSource).toContain("Docs: https://github.com/MrLesk/Backlog.md");
		
		// Verify old branding is not present
		expect(splashSource).not.toContain("backlog init");
		expect(splashSource).not.toContain("backlog task create");
		expect(splashSource).not.toContain("backlog board");
		expect(splashSource).not.toContain("backlog browser");
		expect(splashSource).not.toContain("https://backlog.md");
	});

	it("should verify README has personalized branding", async () => {
		// Read the README file
		const readmeSource = await readFile("README.md", "utf8");
		
		// Verify personalized branding is present
		expect(readmeSource).toContain("npm i -g iv-ai-s.backlog");
		expect(readmeSource).toContain("ivai-backlog init");
		expect(readmeSource).toContain("ivai-backlog task create");
		expect(readmeSource).toContain("ivai-backlog board");
		expect(readmeSource).toContain("ivai-backlog browser");
		expect(readmeSource).toContain("ivai-backlog search");
		
		// Verify old branding is not present in installation commands
		expect(readmeSource).not.toContain("npm i -g backlog.md");
		expect(readmeSource).not.toContain("backlog init");
		expect(readmeSource).not.toContain("backlog task create");
		expect(readmeSource).not.toContain("backlog board");
		expect(readmeSource).not.toContain("backlog browser");
		expect(readmeSource).not.toContain("backlog search");
	});

	it("should verify agent guidelines have personalized branding", async () => {
		// Read the agent guidelines file
		const guidelinesSource = await readFile("src/guidelines/agent-guidelines.md", "utf8");
		
		// Verify personalized branding is present
		expect(guidelinesSource).toContain("ivai-backlog task create");
		expect(guidelinesSource).toContain("ivai-backlog task edit");
		expect(guidelinesSource).toContain("ivai-backlog task list");
		expect(guidelinesSource).toContain("ivai-backlog search");
		expect(guidelinesSource).toContain("ivai-backlog board");
		expect(guidelinesSource).toContain("ivai-backlog browser");
		
		// Verify old branding is not present in the actual content (not in test expectations)
		// The test file itself contains "backlog task create" in assertions, so we need to be more specific
		const contentLines = guidelinesSource.split('\n');
		const nonTestLines = contentLines.filter(line => 
			!line.includes('expect(') && 
			!line.includes('not.toContain') && 
			!line.includes('toContain')
		);
		const nonTestContent = nonTestLines.join('\n');
		
		expect(nonTestContent).not.toContain("backlog task create");
		expect(nonTestContent).not.toContain("backlog task edit");
		expect(nonTestContent).not.toContain("backlog task list");
		expect(nonTestContent).not.toContain("backlog search");
		expect(nonTestContent).not.toContain("backlog board");
		expect(nonTestContent).not.toContain("backlog browser");
	});

	it("should verify MCP server has personalized branding", async () => {
		// Read the MCP server source file
		const mcpSource = await readFile("src/mcp/server.ts", "utf8");
		
		// Verify personalized branding is present
		expect(mcpSource).toContain("iv-ai-s.backlog");
		expect(mcpSource).toContain("ivai-backlog init");
		
		// Verify old branding is not present
		expect(mcpSource).not.toContain("backlog.md");
		expect(mcpSource).not.toContain("backlog init");
	});

	it("should verify test files have personalized branding", async () => {
		// Read a few key test files
		const cliTestSource = await readFile("src/test/cli.test.ts", "utf8");
		const splashTestSource = await readFile("src/test/cli-splash.test.ts", "utf8");
		
		// Verify personalized branding is present in tests
		expect(cliTestSource).toContain("ivai-backlog init command");
		expect(cliTestSource).toContain("iv-ai-s.backlog project");
		expect(splashTestSource).toContain("ivai-backlog init");
		expect(splashTestSource).toContain("ivai-backlog task create");
		expect(splashTestSource).toContain("ivai-backlog board");
		
		// Verify old branding is not present
		expect(cliTestSource).not.toContain("backlog init command");
		expect(cliTestSource).not.toContain("backlog.md project");
		expect(splashTestSource).not.toContain("backlog init");
		expect(splashTestSource).not.toContain("backlog task create");
		expect(splashTestSource).not.toContain("backlog board");
	});

	it("should verify build script outputs correct binary name", async () => {
		// Read package.json to verify build script
		const packageJson = await import("../../package.json");
		
		expect(packageJson.default.scripts.build).toContain("outfile=dist/ivai-backlog");
		expect(packageJson.default.scripts.build).not.toContain("outfile=dist/backlog");
	});

	it("should verify all CLI command references are updated", async () => {
		// This test verifies that the core CLI functionality references are updated
		const cliSource = await readFile("src/cli.ts", "utf8");
		
		// Count occurrences to ensure comprehensive updates
		const ivaiBacklogCount = (cliSource.match(/ivai-backlog/g) || []).length;
		
		// Check for specific old patterns that should not exist in the actual CLI source
		const oldPatterns = [
			'program.name("backlog")',
			'backlog.md',
			'"backlog"',
		];
		
		expect(ivaiBacklogCount).toBeGreaterThan(50); // Should have many references to new branding
		
		// Verify none of the old patterns exist in the CLI source
		for (const pattern of oldPatterns) {
			expect(cliSource).not.toContain(pattern);
		}
	});
});
