
import express from "express";

const app = express();

app.disable("x-powered-by");
app.use(express.json());

app.get("/api/health", (req, res) => {
    res.status(200).json({
        status: "success",
        message: "EventHub backend is running"
    });
});

export default app;
