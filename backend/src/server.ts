import { env } from "./config/env.js";
import { connectDB, setupGracefulShutdown } from "./db/connection.js";
import app from "./app.js";

async function main(): Promise<void> {
  // Connect to MongoDB
  await connectDB();

  // Start HTTP server
  const server = app.listen(env.PORT, () => {
    console.log(`\n🚀  ImmersiLearn API running on http://localhost:${env.PORT}`);
    console.log(`   Environment: ${env.NODE_ENV}`);
    console.log(`   CORS origin: ${env.CORS_ORIGIN}`);
    console.log(`   Health:      http://localhost:${env.PORT}/health\n`);
  });

  // Graceful shutdown
  setupGracefulShutdown(server);
}

main().catch((err) => {
  console.error("❌  Fatal startup error:", err);
  process.exit(1);
});
