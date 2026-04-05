import mongoose from "mongoose";
import dotenv from "dotenv";
import Driver from "./models/driverModel.js";

dotenv.config({ path: "./backend/.env" });

const checkAdmins = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB.");

    const admins = await Driver.find({ isAdmin: true });
    console.log("Admins found:", admins);

    if (admins.length === 0) {
      console.log("No admin found. Creating one...");
      const newAdmin = new Driver({
        firstName: "Admin",
        lastName: "User",
        mobileNumber: "1234567890",
        password: "password123",
        isAdmin: true,
      });
      await newAdmin.save();
      console.log(
        "Admin created with mobileNumber: 1234567890, password: password123"
      );
    }

    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

checkAdmins();
