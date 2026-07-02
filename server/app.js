require("dotenv").config();

const express = require("express");
const morgan = require("morgan");
const axios = require("axios");

const app = express();

app.use(morgan("dev"));

const cache = {};

app.get("/", async (req, res) => {
  const cacheKey = req.url;

  if (cache[cacheKey]) {
    return res.status(200).json(cache[cacheKey]);
  }
 console.log(req.query);
 console.log(process.env.OMDB_API_KEY);
  try {
    const response = await axios.get(
  "http://www.omdbapi.com",
  {
    params: {
      ...req.query,
      apiKey: process.env.OMDB_API_KEY,
    },
  }
);
  console.log(response.data);
    cache[cacheKey] = response.data;

    res.status(200).json(response.data);
  } catch (error) {
    console.log(error.message);
    res.status(500).json({
      error: "Failed to fetch data from OMDB",
    });
  }
});

module.exports = app;