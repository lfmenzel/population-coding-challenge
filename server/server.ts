import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import axios from "axios";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { formatDate } from "./helper";
import { body, validationResult } from "express-validator";

dotenv.config();

const targetServerURL = process.env.TARGET_SERVER_URL || "http://localhost";

const serverHOST = process.env.SERVER_HOST || "http://localhost";
const serverPort = process.env.SERVER_PORT || 3000;
const serverURL = `${serverHOST}:${serverPort}`;

const clientHOST = process.env.CLIENT_HOST || "http://localhost";
const clientPort = process.env.CLIENT_PORT || 4200;
const clientURL = `${clientHOST}:${clientPort}`;

const secretKey = process.env.SECRET_KEY || "very_secret_key";

const corsOptions = {
  origin: clientURL,
  methods: "GET,POST",
};

// TODO put this to a database
let users = [];

const app = express();

app.use(express.json());
app.use(cors(corsOptions));

const authToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];
  if (!token) return res.status(401).send("Token required");
  jwt.verify(token, secretKey, (err, user) => {
    if (err) return res.status(403).send("Invalid or expired token");
    req.user = user;
    next();
  });
};

app.post(
  "/api/signup",
  [
    body("username")
      .isLength({ min: 3 })
      .withMessage("Enter a valid username at least 3 characters long"),
    body("password")
      .isLength({ min: 3 })
      .withMessage("Password must be at least 3 characters long"),
  ],
  async (req, res) => {
    const { username, password } = req.body;
    users = []; //TODO just for testing, use a database
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });
    const hashedPassword = await bcrypt.hash(password, 8);
    users.push({ username, password: hashedPassword });
    res.status(201).send("User created");
  },
);

app.post("/api/login", async (req, res) => {
  const { username, password } = req.body;
  const user = users.find((user) => user.username === username);
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).send("Invalid credentials");
  }
  const token = jwt.sign({ userId: user.username }, secretKey, {
    expiresIn: "1h",
  });
  res.status(200).send({ token });
});

app.get("/api/helloName", authToken, async (req, res) => {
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

app.get("/api/hello", async (req, res) => {
  try {
    res.status(200).json(`Hello World`);
  } catch (error) {
    res.status(500).json({
      error: `Failed to fetch data from ${serverURL}, because of ${error}`,
    });
  }
});

app.get("/api/population", authToken, async (req, res) => {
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
    `Server is running at\n` +
      `${serverURL}/api/hello\n` +
      `${serverURL}/api/helloName?name=Eye%20Able\n` +
      `${serverURL}/api/population?limit=3&offset=7\n` +
      `Client should run at ${clientURL}`,
  ),
);
