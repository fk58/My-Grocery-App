// index.js
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import { connectDB } from "./Config/connectDb.js";
import userRoutes from "./Routes/user.routes.js";
import sellerRoutes from "./Routes/seller.routes.js"
import  connectCloudinay  from "./Config/cloudinary.js";
import productsRoutes from "./Routes/product.routes.js";
import cartRoute from "./Routes/cart.Routes.js"
import orderRoutes from "./Routes/order.Routes.js"
import addressRoutes from "./Routes/address.Routes.js"

dotenv.config();

const app = express();

await connectCloudinay();
// allow multiple origins
const allowedOrigins = ["http://localhost:5173"];
//middlewares
app.use(cors({ origin: allowedOrigins, credentials: true }));
app.use(cookieParser());
app.use(express.json());

// Api endpoints
app.use("/images", express.static("uploads"));
app.use("/api/user", userRoutes);
app.use("/api/seller", sellerRoutes);
app.use("/api/product", productsRoutes);
app.use("/api/cart", cartRoute);
app.use("/api/address", addressRoutes);
app.use("/api/order", orderRoutes);

app.get('/', (req, res) => {
  res.send('✅ Backend API is working!');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  connectDB();
  console.log(`Server is running on port ${PORT}`);
});