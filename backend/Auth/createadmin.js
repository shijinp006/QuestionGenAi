import Admin from "../Admin/model/Admin.model.js";
import bcrypt from "bcrypt";

export const createDefaultAdmin = async (req, res) => {
  try {
    console.log("creae");
    
    // Default admin values
    const name = "Admin";
    const email = "admin@gmail.com";
    const password = "123456";

    // Check if admin already exists
    const existingAdmin = await Admin.findOne({ email });
    if (existingAdmin) {
      return res
        .status(400)
        .json({ success: false, message: "Default admin already exists" });
    }

    // 🔒 Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create admin
    const newAdmin = new Admin({
      name,
      email,
      password: hashedPassword,
    });

    const savedAdmin = await newAdmin.save();

    res.status(201).json({
      success: true,
      message: "Default admin created successfully",
      data: { id: savedAdmin._id, name: savedAdmin.name, email: savedAdmin.email },
    });
  } catch (error) {
    console.error("Admin creation error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};