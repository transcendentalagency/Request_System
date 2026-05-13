import express from "express";
const router = express.Router();
import user from "./user.js";
import request from "./request.js";
import role from "./role.js";

router.use("/user", user);
router.use("/request", request);
router.use("/role", role);

export default router;
