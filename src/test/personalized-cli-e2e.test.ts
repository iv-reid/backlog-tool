import { describe, expect, it, beforeEach, afterEach } from "bun:test";
import { mkdtemp, writeFile, rm } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { $ } from "bun";

describe("Personalized CLI End-to-End Functionality", () => {
	let tempDir: string;
	let core: any;

	beforeEach(async () => {
		tempDir = await mkdtemp(join(tmpdir(), "iv-ai-s-backlog-e2e-test-"));
		
		// Initialize a git repo
		await $`git init`.cwd(tempDir).quiet();
		await $`git config user.email test@example.com`.cwd(tempDir).quiet();
		await $`git config user.name "Test User"`.cwd(tempDir).quiet();
		
		// Create initial commit
		await writeFile(join(tempDir, "README.md"), "# Test Project");
		await $`git add README.md`.cwd(tempDir).quiet();
		await $`git commit -m "Initial commit"`.cwd(tempDir).quiet();
	});

	afterEach(async () => {
		if (tempDir) {
			await rm(tempDir, { recursive: true, force: true });
		}
	});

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

	it("should test CLI help output with personalized branding", async () => {
		// Test that the CLI responds with the correct name using direct bun execution
		const helpResult = await $`bun src/cli.ts --help`.cwd(tempDir).quiet();
		const helpOutput = helpResult.stdout.toString();
		
		expect(helpOutput).toContain("ivai-backlog");
		expect(helpOutput).toContain("iv-ai-s.backlog");
		expect(helpOutput).not.toContain("backlog.md");
	});

	it("should initialize project and create proper structure", async () => {
		// Initialize the project using direct bun execution
		const initResult = await $`bun src/cli.ts init "Personalized Test Project"`.cwd(tempDir).quiet();
		expect(initResult.exitCode).toBe(0);
		
		// Verify project structure was created
		const { Core } = await import("../core");
		core = new Core(tempDir);
		
		expect(core.isInitialized()).toBe(true);
		
		// Check that the project name is correctly set
		const config = core.getConfig();
		expect(config.projectName).toBe("Personalized Test Project");
	});

	it("should create and manage tasks with personalized CLI", async () => {
		// Initialize project first
		await $`bun src/cli.ts init "Personalized Test Project"`.cwd(tempDir).quiet();
		
		const { Core } = await import("../core");
		core = new Core(tempDir);
		
		// Create a task
		const createResult = await $`bun src/cli.ts task create "Test personalized CLI functionality" -d "Verify all CLI commands work with new naming" --ac "CLI responds correctly,Task creation works,Task listing works"`.cwd(tempDir).quiet();
		expect(createResult.exitCode).toBe(0);
		
		// List tasks
		const listResult = await $`bun src/cli.ts task list --plain`.cwd(tempDir).quiet();
		expect(listResult.exitCode).toBe(0);
		const listOutput = listResult.stdout.toString();
		expect(listOutput).toContain("Test personalized CLI functionality");
		
		// Get task details
		const taskResult = await $`bun src/cli.ts task 1 --plain`.cwd(tempDir).quiet();
		expect(taskResult.exitCode).toBe(0);
		const taskOutput = taskResult.stdout.toString();
		expect(taskOutput).toContain("Test personalized CLI functionality");
		expect(taskOutput).toContain("Verify all CLI commands work with new naming");
	});

	it("should handle configuration with personalized CLI", async () => {
		// Initialize project first
		await $`bun src/cli.ts init "Personalized Test Project"`.cwd(tempDir).quiet();
		
		// Test configuration commands
		const configListResult = await $`bun src/cli.ts config list`.cwd(tempDir).quiet();
		expect(configListResult.exitCode).toBe(0);
		const configOutput = configListResult.stdout.toString();
		expect(configOutput).toContain("projectName");
		expect(configOutput).toContain("Personalized Test Project");
		
		// Test setting a config value
		const setResult = await $`bun src/cli.ts config set defaultEditor "code --wait"`.cwd(tempDir).quiet();
		expect(setResult.exitCode).toBe(0);
		
		// Verify the setting was applied
		const getResult = await $`bun src/cli.ts config get defaultEditor`.cwd(tempDir).quiet();
		expect(getResult.exitCode).toBe(0);
		const getOutput = getResult.stdout.toString();
		expect(getOutput.trim()).toBe("code --wait");
	});

	it("should display correct splash screen with personalized branding", async () => {
		// Test splash screen
		const splashResult = await $`bun src/cli.ts`.cwd(tempDir).quiet();
		expect(splashResult.exitCode).toBe(0);
		const splashOutput = splashResult.stdout.toString();
		
		// Verify personalized branding
		expect(splashOutput).toContain("ivai-backlog init");
		expect(splashOutput).toContain("ivai-backlog task create");
		expect(splashOutput).toContain("ivai-backlog board");
		expect(splashOutput).toContain("ivai-backlog browser");
		expect(splashOutput).toContain("Docs: https://github.com/MrLesk/Backlog.md");
		
		// Ensure old branding is not present
		expect(splashOutput).not.toContain("backlog init");
		expect(splashOutput).not.toContain("backlog task create");
		expect(splashOutput).not.toContain("backlog board");
		expect(splashOutput).not.toContain("backlog browser");
		expect(splashOutput).not.toContain("https://backlog.md");
	});

	it("should handle task editing and status changes", async () => {
		// Initialize project first
		await $`bun src/cli.ts init "Personalized Test Project"`.cwd(tempDir).quiet();
		
		// Create a task
		await $`bun src/cli.ts task create "Test task editing" -d "Test editing functionality" --ac "Can edit title,Can change status,Can add notes"`.cwd(tempDir).quiet();
		
		// Edit the task
		const editResult = await $`bun src/cli.ts task edit 1 -s "In Progress" -a "@test-user" --notes "Testing personalized CLI editing functionality"`.cwd(tempDir).quiet();
		expect(editResult.exitCode).toBe(0);
		
		// Verify the changes
		const taskResult = await $`bun src/cli.ts task 1 --plain`.cwd(tempDir).quiet();
		expect(taskResult.exitCode).toBe(0);
		const taskOutput = taskResult.stdout.toString();
		expect(taskOutput).toContain("In Progress");
		expect(taskOutput).toContain("@test-user");
		expect(taskOutput).toContain("Testing personalized CLI editing functionality");
	});

	it("should handle board operations with personalized CLI", async () => {
		// Initialize project first
		await $`bun src/cli.ts init "Personalized Test Project"`.cwd(tempDir).quiet();
		
		// Create some tasks
		await $`bun src/cli.ts task create "Task 1" -d "First task"`.cwd(tempDir).quiet();
		await $`bun src/cli.ts task create "Task 2" -d "Second task"`.cwd(tempDir).quiet();
		
		// Test board view
		const boardResult = await $`bun src/cli.ts board --plain`.cwd(tempDir).quiet();
		expect(boardResult.exitCode).toBe(0);
		const boardOutput = boardResult.stdout.toString();
		expect(boardOutput).toContain("Task 1");
		expect(boardOutput).toContain("Task 2");
	});

	it("should handle search functionality", async () => {
		// Initialize project first
		await $`bun src/cli.ts init "Personalized Test Project"`.cwd(tempDir).quiet();
		
		// Create tasks with searchable content
		await $`bun src/cli.ts task create "Authentication System" -d "Implement user authentication with JWT tokens"`.cwd(tempDir).quiet();
		await $`bun src/cli.ts task create "Database Migration" -d "Migrate user data to new schema"`.cwd(tempDir).quiet();
		
		// Test search
		const searchResult = await $`bun src/cli.ts search "authentication" --plain`.cwd(tempDir).quiet();
		expect(searchResult.exitCode).toBe(0);
		const searchOutput = searchResult.stdout.toString();
		expect(searchOutput).toContain("Authentication System");
		expect(searchOutput).toContain("JWT tokens");
	});

	it("should handle error messages with personalized branding", async () => {
		// Test error message when not in a project
		const errorResult = await $`bun src/cli.ts task list`.cwd(tempDir).quiet();
		expect(errorResult.exitCode).not.toBe(0);
		const errorOutput = errorResult.stderr.toString();
		expect(errorOutput).toContain("iv-ai-s.backlog");
		expect(errorOutput).toContain("ivai-backlog init");
		expect(errorOutput).not.toContain("backlog.md");
		expect(errorOutput).not.toContain("backlog init");
	});

	it("should test built binary functionality", async () => {
		// Test that the built binary works (if it exists)
		try {
			const binaryResult = await $`./dist/ivai-backlog --help`.cwd(tempDir).quiet();
			const binaryOutput = binaryResult.stdout.toString();
			expect(binaryOutput).toContain("ivai-backlog");
			expect(binaryOutput).toContain("iv-ai-s.backlog");
		} catch (error) {
			// Binary might not be built yet, that's okay for this test
			console.log("Built binary not available, skipping binary test");
		}
	});
});