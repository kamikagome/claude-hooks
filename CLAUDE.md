# Claude Hooks Project

This project contains custom hooks for Claude Code CLI to enforce security policies and enhance development workflows.

## Project Structure

- `.claude/` - Claude Code configuration files
- `hooks/js/` - JavaScript hook implementations
- `hooks/scripts/` - Shell scripts for hooks
- `hooks/src/` - TypeScript source files

## Available Hooks

### read_hook.js
Prevents Claude from reading sensitive files like `.env`.

### query_hook.js
Filters search queries to prevent searching for sensitive patterns.

### tsc.js
Runs TypeScript type checking before file writes.

## Setup

1. Copy `.claude/settings.example.json` to `.claude/settings.local.json`
2. Run `npm install` to install dependencies
3. Customize hooks as needed

## Hook Exit Codes

- `0` - Allow the operation
- `1` - Error occurred
- `2` - Block the operation (with message to stderr)

## Best Practices

1. **Validate and sanitize inputs** - Never trust input data blindly
2. **Always quote shell variables** - Use `"$VAR"` not `$VAR`
3. **Block path traversal** - Check for `..` in file paths
4. **Use absolute paths** - Specify full paths for scripts
5. **Skip sensitive files** - Avoid `.env`, `.git/`, keys, etc.
