import express from "express";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("EventHive server is running!");
});

export default app;