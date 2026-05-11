import express, { json } from "express";
import mathRoutes from "./routes/math.routes.js";
import serverless from "serverless-http";

const app = express();
app.use(json());

app.use("/api/math", mathRoutes);

export const handler = serverless(app);
