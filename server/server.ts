import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import axios from "axios";

import { formatDate } from "./helper";

dotenv.config();

const app = express();

const targetServerURL = process.env.TARGET_SERVER_URL || "http://localhost";

const serverHOST = process.env.SERVER_HOST || "http://localhost";
const serverPort = process.env.SERVER_PORT || 3000;
const serverURL = `${serverHOST}:${serverPort}`;

const clientHOST = process.env.CLIENT_HOST || "http://localhost";
const clientPort = process.env.CLIENT_PORT || 4200;
const clientURL = `${clientHOST}:${clientPort}`;

const corsOptions = {
  origin: clientURL,
  methods: "GET,POST",
};

app.use(cors(corsOptions));

app.get("/api/hello", async (req, res) => {
  try {
    res.status(200).json(`Hello World`);
  } catch (error) {
    res.status(500).json({
      error: `Failed to fetch data from ${serverURL}, because of ${error}`,
    });
  }
});

app.get("/api/helloName", async (req, res) => {
  try {
    const name = req.query.name;
    if (!name) {
      res.status(500).json({ error: `Missing required query parameter: name` });
    } else {
      const date = formatDate(new Date());
      res.status(200).json(`Hallo ${name}. Heute ist der ${date}`);
    }
  } catch (error) {
    res.status(500).json({
      error: `Failed to fetch data from ${serverURL}, because of ${error}`,
    });
  }
});

app.get("/api/population", async (req, res) => {
  try {
    const limit = req.query.limit;
    //TOOD use offset to show latest data, seems to be not working
    const offset = req.query.offset;
    if (!limit) {
      res
        .status(500)
        .json({ error: `Missing required query parameters: limit` });
    } else {
      const response = await axios.get(
        `${targetServerURL}/tesseract/data.jsonrecords?cube=pums_5&drilldowns=Nation,Year&measures=Total+Population&limit=${limit}&offset=${offset || 0}`,
      );
      res.json(response.data);
    }
  } catch (error) {
    res.status(500).json({
      error: `Failed to fetch data from ${targetServerURL} with error: ${error}`,
    });
  }
});

app.listen(serverPort, () =>
  console.log(
    `Server is running at\n ${serverURL}/api/hello\n ${serverURL}/api/helloName?name=Eye%20Able\n ${serverURL}/api/population?limit=3&offset=7\nClient should run at ${clientURL}`,
  ),
);
