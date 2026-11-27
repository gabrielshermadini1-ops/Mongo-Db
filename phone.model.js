import mongoose from "mongoose";

const phoneSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "სახელი სავალდებულოა"],
      minlength: [2, "სახელი უნდა შედგებოდეს მინიმუმ 2 სიმბოლოსგან"],
      trim: true,
    },
    specs: {
      type: String,
      default: "კარგი ტელეფონი",
      trim: true,
    },
    price: {
      type: Number,
      required: [true, "ფასი სავალდებულოა"],
      min: [100, "ფასი უნდა იყოს მინიმუმ 100"],
    },
    description: {
      type: String,
      required: [true, "აღწერა სავალდებულოა"],
      trim: true,
      validate: {
        validator: function (v) {
          return typeof v === "string" && v.trim().length > 5;
        },
        message: "აღწერა არ უნდა იყოს ცარიელი და უნდა იყოს 5 სიმბოლოზე მეტი",
      },
    },
  },
  {
    collection: "phones",
    timestamps: true,
  }
);

const Phone = mongoose.model("Phone", phoneSchema, "phones");

export default Phone;
