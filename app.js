import express from "express";

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
    res.send("Hello from EC2 Server 🚀");
});

app.get("/about", (req, res) => {
    res.send("This is running on AWS EC2");
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});