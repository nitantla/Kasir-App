import express, { Request, Response } from "express";
import authRoutes from "./routes/auth.routes.js";

const app = express();
const PORT: number = 3000;

app.get("/health", (req: Request, res: Response) => {
  res.json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`Server jalan di http://localhost:${PORT}`);
});

app.use(express.json());
app.use("/auth", authRoutes);
