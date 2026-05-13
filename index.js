require("dotenv").config();

const express = require("express");
const axios = require("axios");
const path = require("path");

const app = express();

app.use(
  express.urlencoded({
    extended: true,
  })
);

app.use(
  express.static(
    path.join(__dirname, "public")
  )
);

app.set("view engine", "pug");

const PORT = 3000;

const BASE_URL =
  "https://api.hubapi.com";

const OBJECT_TYPE =
  "contacts";

const headers = {
  Authorization:
    `Bearer ${process.env.PRIVATE_APP_ACCESS_TOKEN}`,
  "Content-Type":
    "application/json",
};

// HOMEPAGE

app.get("/", async (req, res) => {

  try {

    const response =
      await axios.get(

        `${BASE_URL}/crm/v3/objects/${OBJECT_TYPE}`,

        {
          headers,

          params: {
            properties:
              "firstname,lastname,email",
          },
        }

      );

    res.render(
      "homepage",
      {
        title: "Homepage",

        records:
          response.data.results,
      }
    );

  } catch (error) {

    console.log(
      error.response?.data ||
      error.message
    );

    res.send(
      "Error loading contacts"
    );

  }

});

// UPDATE PAGE

app.get(
  "/update-cobj",
  (req, res) => {

    res.render(
      "updates",
      {
        title:
          "Add Contact",
      }
    );

  }
);

// CREATE CONTACT

app.post(
  "/update-cobj",

  async (req, res) => {

    try {

      const {
        name,
        genre,
        rating,
      } = req.body;

      await axios.post(

        `${BASE_URL}/crm/v3/objects/${OBJECT_TYPE}`,

        {
          properties: {

            firstname:
              name,

            lastname:
              genre,

            email:
              rating,

          },
        },

        {
          headers,
        }

      );

      res.redirect("/");

    } catch (error) {

      console.log(
        error.response?.data ||
        error.message
      );

      res.send(
        "Error creating contact"
      );

    }

  }
);

// SERVER

app.listen(
  PORT,

  () => {

    console.log(
      `Server running on port ${PORT}`
    );

  }
);