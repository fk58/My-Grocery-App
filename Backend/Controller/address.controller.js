import Address from "../Models/address.model.js";

// POST /api/address/add
export const addAddress = async (req, res) => {
  try {
    const { address } = req.body;
    const userId = req.user;

    console.log("Incoming request to add address:");
    console.log("Request body:", req.body);
    console.log("User ID from req.user:", userId);

    // Basic validation
    if (!address || !userId) {
      return res.status(400).json({ success: false, message: "Invalid address or user ID" });
    }

    const newAddressData = {
      ...address,
      userId,
    };

    console.log("Creating address with data:", newAddressData);

    const savedAddress = await Address.create(newAddressData);

    res.status(201).json({
      success: true,
      message: "Address added successfully",
      data: savedAddress,
    });
  } catch (error) {
    console.error("Error in addAddress:", error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message, // optional: useful for debugging in dev
    });
  }
};


//get address:// /api/address/get
export const getAddress = async (req, res) => {
  try {
    const userId = req.user;
    const addresses = await Address.find({ userId });
    res.status(200).json({ success: true, addresses });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};