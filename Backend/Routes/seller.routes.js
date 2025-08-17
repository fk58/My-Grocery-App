import express from "express";
import {
  checkAuth,
  sellerLogin,
  sellerLogout,
} from "../Controller/seller.controller.js";
import  verifySeller  from "../Middlewares/auth.Seller.js";
const router = express.Router();

router.post("/login", sellerLogin);
router.get("/is-auth", verifySeller, checkAuth);
router.get("/logout", verifySeller, sellerLogout);

export default router;