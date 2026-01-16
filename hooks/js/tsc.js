const { execSync } = require("child_process");

async function main() {
  const chunks = [];
  for await (const chunk of process.stdin) {
    chunks.push(chunk);
  }
  const toolArgs = JSON.parse(Buffer.concat(chunks).toString());

  // Run TypeScript type checking before allowing file writes
  const filePath = toolArgs.tool_input?.file_path || "";

  // Only check TypeScript/JavaScript files
  if (filePath.endsWith(".ts") || filePath.endsWith(".tsx")) {
    try {
      execSync("npx tsc --noEmit", { stdio: "pipe" });
      console.log("TypeScript check passed");
    } catch (error) {
      console.error("TypeScript check failed:");
      console.error(error.stdout?.toString() || error.message);
      process.exit(2);
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
