import jwt from "jsonwebtoken";

const verifySeller = async (req, res, next) => {
  try {
    const { sellerToken } = req.cookies;

    if (!sellerToken) {
      return res.status(401).json({ message: "Unauthorized: No token provided", success: false });
    }

    const decoded = jwt.verify(sellerToken, process.env.JWT_SECRET);

    // Optional: Log or attach decoded data to the request object for later use
    req.seller = decoded;

    if (decoded.email === process.env.SELLER_EMAIL) {
      return next();
    }

    return res.status(403).json({ message: "Forbidden: Invalid seller", success: false });

  } catch (error) {
    console.error("Error in verifySeller middleware:", error.message);
    return res.status(401).json({ message: "Invalid or expired token", success: false });
  }
};

export default verifySeller;
