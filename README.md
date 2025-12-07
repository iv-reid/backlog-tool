# Backlog Tool

Markdown-native Task Manager & Kanban visualizer for any Git repository.

## Overview

This tool turns any folder with a Git repo into a **self-contained project board** powered by plain Markdown files and a zero-config CLI.

## Features

- **Markdown-native tasks** - manage every issue as a plain `.md` file
- **AI-Ready** - Works with Claude Code, Gemini CLI, Codex & any other MCP or CLI compatible AI assistants
- **Instant terminal Kanban** - `backlog board` paints a live board in your shell
- **Modern web interface** - `backlog browser` launches a sleek web UI for visual task management
- **Powerful search** - fuzzy search across tasks, docs & decisions
- **100% private & offline** - backlog lives entirely inside your repo
- **Cross-platform** - runs on macOS, Linux, and Windows
- **MIT-licensed & open-source**

## Quick Start

```bash
# Install dependencies
bun install

# Initialize a project
bun run cli init "My Project"

# Create tasks
bun run cli task create "My first task"

# View the board
bun run cli board
```

## Development

```bash
# Install dependencies
bun install

# Run tests
bun test

# Build
bun run build

# Format and lint
bun run check .
```

## CLI Reference

| Action | Command |
|--------|---------|
| Initialize project | `backlog init [project-name]` |
| Create task | `backlog task create "Title"` |
| List tasks | `backlog task list` |
| View task | `backlog task <id>` |
| Edit task | `backlog task edit <id>` |
| View board | `backlog board` |
| Web interface | `backlog browser` |
| Search | `backlog search "query"` |

## MCP Integration

Supports Model Context Protocol for AI coding assistants:

```bash
# Claude Code
claude mcp add backlog -- backlog mcp start

# Codex
codex mcp add backlog backlog mcp start

# Gemini CLI
gemini mcp add backlog -s user backlog mcp start
```

## Project Structure

```
backlog/
├── tasks/       # Task markdown files
├── docs/        # Documentation
├── decisions/   # Decision records
└── config.yml   # Project configuration
```

## License

MIT License - see [LICENSE](LICENSE) for details.
