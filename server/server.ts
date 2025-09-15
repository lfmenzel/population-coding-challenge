import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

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
  } catch (error) {
    res.status(500).json({
      error: `Failed to fetch data from ${serverURL}, because of ${error}`,
    });
  }
});

app.listen(serverPort, () =>
  console.log(
    `Server is running at ${serverURL}/api/hello\nTClient should run at ${clientURL}`,
  ),
);
