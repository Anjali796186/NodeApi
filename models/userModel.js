const mongoose = require("mongoose");

//schema
const userSchema = new mongoose.Schema(
  {
    userName: {
      type: String,
      required: [true, "user name is required"],
    },
    email: {
      type: String,
      required: [true, "email is required"],
      unique: true,
    },
    password: {
      type: String,
      required: [true, "password is required"],
    },
    address: {
      type: Array,
    },
    phone: {
      type: String,
      required: [true, "phone number is required"],
    },
    userType: {
      type: String,
      required: [true, "user Type is required"],
      default: "client",
      enum: ["client", "admin", "vendor", "driver"],
    },
    profile: {
      type: String,
      default:
        "https://www.google.com/url?sa=i&url=https%3A%2F%2Fpngtree.com%2Fso%2Fprofile-icon&psig=AOvVaw3BopyFo1P6BMHvaJZvKtVw&ust=1759213801068000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCNjbiqCs_Y8DFQAAAAAdAAAAABAE",
    },
  },
  { timestamps: true }
);

//export
module.exports = mongoose.model("User", userSchema);
