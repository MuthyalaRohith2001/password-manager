import express from "express";
import { MongoClient } from "mongodb";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import  cors  from 'cors';
dotenv.config();

const app = express();
app.use(bodyParser.json());
app.use(cors())

async function startServer() {
  try {
    const client = new MongoClient(process.env.MONGO_URI);
    await client.connect();
    console.log("MongoDB connected");

    const db = client.db("password-manager");
    const collection = db.collection("data");

    app.get("/", async (req, res) => {
      const findResult = await collection.find({}).toArray();
      res.json(findResult);
    });

    app.post("/", async (req, res) => {
      const data = req.body;
      const userData = await collection.insertOne(data);
      res.send({ success: true });
    });

    app.delete("/", async (req, res) => {
      const data = req.body;
      const userData = await collection.deleteOne(data);
      res.send({ success: true });
    });

    app.listen(process.env.PORT, () => {
      console.log(`Server running at http://localhost:${process.env.PORT}`);
    });
  } catch (error) {
    console.error("Connection Error:", error);
  }
}

startServer();
