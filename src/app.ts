import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes";
import taskRoutes from "./routes/taskRoutes";
import errorHandler from "./middlewares/error";
import rateLimiter from "./middlewares/rate";
import { morganLogger } from "./middlewares/logger";

const app = express();

app.use(cors());
app.use(express.json());
app.use(morganLogger); 
app.use(rateLimiter);

app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

app.use(errorHandler);

export default app;
