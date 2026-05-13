import express from "express";
const router = express.Router();

import db from "../db/connection.js";

// @route    GET /roles
// @desc     Get all roless
// @access   Private
router.get("/", async (req, res) => {
  try {
    const connection = await db();
    const query = "SELECT * FROM roles";

    const [results] = await connection.query(query);
    res.json(results);
  } catch (error) {
    console.error(error);
    res.status(500).send("error getting roless");
  }
});

// @route    GET /roles/:id
// @desc     Get one roles
// @access   Private
router.get("/:id", async (req, res) => {
  try {
    const connection = await db();
    const { id } = req.params;
    const query = "SELECT * FROM roles WHERE id = ?";

    const [results] = await connection.query(query, [id]);
    res.json(results);
  } catch (error) {
    console.error(error);
    res.status(500).send("error getting roles");
  }
});

// @route    POST /roles
// @desc     POST one roles
// @access   Private
router.post("/", async (req, res) => {
  try {
    const connection = await db();
    const query = "INSERT INTO roles (Role, User) VALUES (?,?)";

    const [results] = await connection.query(query);
    res.json(results);
  } catch (error) {
    console.error(error);
    res.status(500).send("error on roles post");
  }
});

// @route    PUT /roles/:id
// @desc     PUT one roles
// @access   Private
router.put("/:id", async (req, res) => {
  try {
    const connection = await db();
    const { id } = req.params;
    const query = "UPDATE roles SET (Role = ?, User = ?) WHERE id = ?";

    const [results] = await connection.query(query, [id]);
    res.json(results);
  } catch (error) {
    console.error(error);
    res.status(500).send("error on roles post");
  }
});

// @route    DELETE /roles/:id
// @desc     DELETE one roles
// @access   Private
router.delete("/:id", async (req, res) => {
  try {
    const connection = await db();
    const { id } = req.params;
    const query = "DELETE FROM roles WHERE id = ?";

    const [results] = await connection.query(query, [id]);
    res.json(results);
  } catch (error) {
    console.error(error);
    res.status(500).send("error deleting roles");
  }
});

export default router;
