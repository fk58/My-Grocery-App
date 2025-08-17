import express from "express";
import {
  checkAuth,
  loginUser,
  logout,
  registerUser,
} from "../Controller/user.controller.js";
import authUser from "../Middlewares/authUser.js";
const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/is-auth", authUser, checkAuth);
router.get("/logout", authUser, logout);

export default router;