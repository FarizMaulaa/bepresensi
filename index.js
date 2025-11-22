const express = require("express");
const app = express();
const dotenv = require("dotenv");
const cors = require("cors");
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

dotenv.config();
app.use(express.json());
app.use(
  cors({
    origin: "https://dnwqvb8d-5174.asse.devtunnels.ms",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true, // Izinkan pengiriman credentials (jika diperlukan)
  })
);
const port = 3000;

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/user", async (req, res) => {
  const user = await prisma.presensi.findMany();
  res.send(user);
});

app.post("/presensi", async (req, res) => {
  try {
    const { name, clockIn, location } = req.body;
    const pres = await prisma.presensi.create({
      data: {
        name,
        clockIn,
        location,
      },
    });
    res.json(pres);
    console.log(pres);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Error create presensi" });
  }
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
