import mongoose from "mongoose";
import { env } from "../config/env.js";

export async function connectDB(): Promise<void> {
  try {
    const conn = await mongoose.connect(env.MONGO_URI, {
      // Mongoose 8+ does not need useNewUrlParser / useUnifiedTopology
    });
    console.log(`✅  MongoDB connected: ${conn.connection.host}`);
  } catch (err) {
    console.error("❌  MongoDB connection error:", err);
    process.exit(1);
  }
}

import type { Server } from "http";

/** Gracefully close the HTTP server and MongoDB connection on SIGINT/SIGTERM/errors */
export function setupGracefulShutdown(server?: Server): void {
  let isShuttingDown = false;

  const shutdown = async (signal: string) => {
    if (isShuttingDown) return;
    isShuttingDown = true;
    console.log(`\n🛑  ${signal} received — initiating graceful shutdown...`);

    if (server) {
      server.close(() => {
        console.log("   HTTP server closed to new requests.");
      });
    }

    try {
      await mongoose.connection.close(false);
      console.log("   MongoDB connection closed.");
    } catch (err) {
      console.error("   Error closing MongoDB connection:", err);
    }

    process.exit(0);
  };

  process.on("SIGINT", () => shutdown("SIGINT"));
  process.on("SIGTERM", () => shutdown("SIGTERM"));

  process.on("unhandledRejection", (reason) => {
    console.error("❌  Unhandled Promise Rejection:", reason);
  });

  process.on("uncaughtException", (error) => {
    console.error("❌  Uncaught Exception:", error);
    shutdown("uncaughtException");
  });
}
