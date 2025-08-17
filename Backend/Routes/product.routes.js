import express from "express";

import verifySeller  from "../Middlewares/auth.Seller.js";
import {
  addProduct,
  changeStock,
  getProductById,
  getProducts,
} from "../Controller/product.controller.js";
import { upload } from "../Config/multer.js";
const router = express.Router();

router.post("/add-product", verifySeller, upload.array("image", 4), addProduct);
router.get("/list", getProducts);
router.get("/id", getProductById);
router.post("/stock", verifySeller, changeStock);

export default router;