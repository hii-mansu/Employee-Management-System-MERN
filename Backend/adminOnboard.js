import User from "./models/User.js";
import bcrypt from "bcrypt";
import mongooseConnect from "./database/db.js"

const newAdminRegister = async () => {
    mongooseConnect();
  try {
    const hashPassword = await bcrypt.hash("admin", 10);
    const newAdmin = new User ({
      name: "admin",
      email: "admin@gmail.com",
      password: hashPassword,
      role: "admin",
    });
    await newAdmin.save();
  } catch (error) {
    console.log(error);
  }
};

newAdminRegister();