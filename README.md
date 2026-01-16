# Claude Hooks

Custom hooks for [Claude Code CLI](https://docs.anthropic.com/en/docs/claude-code) to enforce security policies and enhance development workflows.

![Hook blocking .env file access](Screenshot%202026-01-16%20at%204.54.58%20PM.png)

## Features

- **Protect Sensitive Files** - Prevent Claude from reading `.env` and other sensitive files
- **Filter Search Queries** - Block searches for sensitive patterns like passwords and API keys
- **TypeScript Validation** - Run type checking before allowing file writes

## Installation

```bash
git clone https://github.com/yourusername/claudehooks.git
cd claudehooks
npm install
```

## Setup

1. Copy the example settings to create your local configuration:
   ```bash
   cp .claude/settings.example.json .claude/settings.local.json
   ```

2. Customize the hooks in `.claude/settings.local.json` as needed

## Available Hooks

### Read Hook (`read_hook.js`)

Prevents Claude from reading sensitive files like `.env`.

```javascript
// Blocks any file path containing ".env"
if (readPath.includes(".env")) {
  console.error("You cannot read the .env file");
  process.exit(2);
}
```

### Query Hook (`query_hook.js`)

Filters search queries to prevent searching for sensitive patterns.

**Blocked patterns:**
- `password`
- `secret`
- `api_key`
- `token`

### TypeScript Hook (`tsc.js`)

Runs TypeScript type checking before allowing writes to `.ts` or `.tsx` files.

## Configuration

Hooks are configured in `.claude/settings.local.json`:

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Read",
        "hooks": [
          {
            "type": "command",
            "command": "node hooks/js/read_hook.js"
          }
        ]
      },
      {
        "matcher": "Grep",
        "hooks": [
          {
            "type": "command",
            "command": "node hooks/js/query_hook.js"
          }
        ]
      }
    ]
  }
}
```

## Hook Exit Codes

| Code | Meaning |
|------|---------|
| `0`  | Allow the operation |
| `1`  | Error occurred |
| `2`  | Block the operation (message sent to stderr) |

## Project Structure

```
claudehooks/
├── .claude/
│   ├── settings.example.json    # Example configuration
│   └── settings.local.json      # Your local settings (gitignored)
├── hooks/
│   └── js/
│       ├── read_hook.js         # File read protection
│       ├── query_hook.js        # Search query filtering
│       └── tsc.js               # TypeScript validation
├── package.json
└── tsconfig.json
```

## Creating Custom Hooks

Hooks receive tool arguments via stdin as JSON. Here's a template:

```javascript
async function main() {
  const chunks = [];
  for await (const chunk of process.stdin) {
    chunks.push(chunk);
  }
  const toolArgs = JSON.parse(Buffer.concat(chunks).toString());

  // Your validation logic here
  // Exit with code 2 to block, code 0 to allow
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
```

## Security Best Practices

Here are some key practices for writing more secure hooks:

1. **Validate and sanitize inputs** - Never trust input data blindly
2. **Always quote shell variables** - Use `"$VAR"` not `$VAR`
3. **Block path traversal** - Check for `..` in file paths
4. **Use absolute paths** - Specify full paths for scripts
5. **Skip sensitive files** - Avoid `.env`, `.git/`, keys, etc.

## License

MIT
