import express from "express";
const router = express.Router();

import db from "../db/connection.js";

// @route    GET /request
// @desc     Get all requests
// @access   Private
router.get("/", async (req, res) => {
  try {
    const connection = await db();
    const query = "SELECT * FROM request";

    const [results] = await connection.query(query);
    res.json(results);
  } catch (error) {
    console.error(error);
    res.status(500).send("error getting requests");
  }
});

// @route    GET /request/:id
// @desc     Get one request
// @access   Private
router.get("/:id", async (req, res) => {
  try {
    const connection = await db();
    const { id } = req.params;
    const query = "SELECT * FROM request WHERE id = ?";

    const [results] = await connection.query(query, [id]);
    res.json(results);
  } catch (error) {
    console.error(error);
    res.status(500).send("error getting request");
  }
});

// @route    POST /request
// @desc     POST one request
// @access   Private
router.post("/", async (req, res) => {
  try {
    const connection = await db();
    const query =
      "INSERT INTO request (Title, Manager, User, Approved, Notes, StartDay, StartTime, EndDay, EndTime) VALUES (?,?,?,?,?,?,?,?,?)";

    const [results] = await connection.query(query);
    res.json(results);
  } catch (error) {
    console.error(error);
    res.status(500).send("error on request post");
  }
});

// @route    PUT /request/:id
// @desc     PUT one request
// @access   Private
router.put("/:id", async (req, res) => {
  try {
    const connection = await db();
    const { id } = req.params;
    const query =
      "UPDATE request SET (Title = ?, Manager = ?, User = ?, Approved = ?, Notes = ?, StartDay = ?, StartTime = ?, EndDay = ?, EndTime = ?) WHERE id = ?";

    const [results] = await connection.query(query, [id]);
    res.json(results);
  } catch (error) {
    console.error(error);
    res.status(500).send("error on request post");
  }
});

// @route    DELETE /request/:id
// @desc     DELETE one request
// @access   Private
router.delete("/:id", async (req, res) => {
  try {
    const connection = await db();
    const { id } = req.params;
    const query = "DELETE FROM request WHERE id = ?";

    const [results] = await connection.query(query, [id]);
    res.json(results);
  } catch (error) {
    console.error(error);
    res.status(500).send("error deleting request");
  }
});

export default router;
