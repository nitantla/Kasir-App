import express from "express";

const app = express();
const PORT: number = 3000;

app.get("/health", (req, res) => {
    res.json({ status: "ok"});
});

app.listen(PORT, () => {
    console.log(`Server jalan di http://localhost:${PORT}`);
});