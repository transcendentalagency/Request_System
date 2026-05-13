import express from "express";
const router = express.Router();

import db from "../db/connection.js";

// @route    GET /user
// @desc     Get all users
// @access   Private
router.get("/", async (req, res) => {
  try {
    const connection = await db();
    const query = "SELECT * FROM user";

    const [results] = await connection.query(query);
    res.json(results);
  } catch (error) {
    console.error(error);
    res.status(500).send("error getting users");
  }
});

// @route    GET /user/:id
// @desc     Get one user
// @access   Private
router.get("/:id", async (req, res) => {
  try {
    const connection = await db();
    const { id } = req.params;
    const query = "SELECT * FROM user WHERE id = ?";

    const [results] = await connection.query(query, [id]);
    res.json(results);
  } catch (error) {
    console.error(error);
    res.status(500).send("error getting user");
  }
});

// @route    POST /user
// @desc     POST one user
// @access   Private
router.post("/", async (req, res) => {
  try {
    const connection = await db();
    const query =
      "INSERT INTO user (Username, Email, Position, Role, Active) VALUES (?,?,?,?,?)";

    const [results] = await connection.query(query);
    res.json(results);
  } catch (error) {
    console.error(error);
    res.status(500).send("error on user post");
  }
});

// @route    PUT /user/:id
// @desc     PUT one user
// @access   Private
router.put("/:id", async (req, res) => {
  try {
    const connection = await db();
    const { id } = req.params;
    const query =
      "UPDATE user SET (Username = ?, Email = ?, Position = ?, Role = ?, Active = ?) WHERE id = ?";

    const [results] = await connection.query(query, [id]);
    res.json(results);
  } catch (error) {
    console.error(error);
    res.status(500).send("error on user post");
  }
});

// @route    DELETE /user/:id
// @desc     DELETE one user
// @access   Private
router.delete("/:id", async (req, res) => {
  try {
    const connection = await db();
    const { id } = req.params;
    const query = "DELETE FROM user WHERE id = ?";

    const [results] = await connection.query(query, [id]);
    res.json(results);
  } catch (error) {
    console.error(error);
    res.status(500).send("error deleting user");
  }
});

export default router;
