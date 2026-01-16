async function main() {
  const chunks = [];
  for await (const chunk of process.stdin) {
    chunks.push(chunk);
  }
  const toolArgs = JSON.parse(Buffer.concat(chunks).toString());

  // pattern is the search pattern Claude is using
  const pattern = toolArgs.tool_input?.pattern || "";
  const path = toolArgs.tool_input?.path || "";

  // TODO: Add query filtering logic here
  // Example: block searches for sensitive patterns
  const sensitivePatterns = ["password", "secret", "api_key", "token"];

  for (const sensitive of sensitivePatterns) {
    if (pattern.toLowerCase().includes(sensitive)) {
      console.error(`Searching for "${sensitive}" patterns is not allowed`);
      process.exit(2);
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
