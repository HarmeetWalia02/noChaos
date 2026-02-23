import cors from "cors";
import express from "express";
import activityRoutes from "./routes/activity.routes.js";
import authRoutes from "./routes/auth.routes.js";
import profilePromptRoutes from "./routes/profile.prompts.routes.js";
import profileRoutes from "./routes/profile.routes.js";
import protectedRoutes from "./routes/protected.routes.js";
import relationshipRoutes from "./routes/relationship.routes.js";
import searchRoutes from "./routes/search.routes.js";




const app = express();

app.use(cors());
app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.json({ message: "Backend is running 🚀" });
});

// Mount routes
app.use("/auth", authRoutes);

app.use("/protected", protectedRoutes);

app.use("/profile", profileRoutes);

app.use("/relationship", relationshipRoutes);

app.use("/search", searchRoutes);

app.use("/profile/prompts", profilePromptRoutes);

app.use("/activity", activityRoutes);


export default app;
