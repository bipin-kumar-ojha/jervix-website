// Express API server entry for local/self-hosted email & demo-request handling
import "dotenv/config";
import express from "express";
import cors from "cors";
import demoRequestRoutes from "./server/routes/demoRequest.routes.js";
import partnerRoutes from "./server/routes/partner.routes.js";

const app = express();
app.use(express.json());
app.use(cors());

app.use("/api/v1/demo-requests", demoRequestRoutes);
app.use("/api/v1/partners", partnerRoutes);

const PORT = process.env.PORT || 4000;

async function startServer() {
  const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI;
  if (mongoUri) {
    try {
      const { default: mongoose } = await import("mongoose");
      await mongoose.connect(mongoUri);
      console.log("MongoDB connected for DemoRequest API");
    } catch (error) {
      console.error("MongoDB connection error:", error.message);
    }
  } else {
    console.warn("MONGODB_URI not set; DemoRequest writes require MongoDB connection.");
  }

  app.listen(PORT, () => {
    console.log(`API server running on port ${PORT}`);
  });
}

startServer();
