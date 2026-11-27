import express from "express";
import dotenv from "dotenv";
import connectDB from "./db.js";
import Phone from "./phone.model.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// სატესტო GET endpoint-ები
app.get("/", (req, res) => {
  res.json({ message: "Server is running successfully!" });
});

app.get("/test", (req, res) => {
  res.json({ message: "სატესტო endpoint მუშაობს!", status: "success" });
});

// GET /phones - ყველა ტელეფონის წამოღება
app.get("/phones", async (req, res) => {
  try {
    const phones = await Phone.find();
    res.status(200).json(phones);
  } catch (error) {
    res.status(500).json({ message: "სერვერის შეცდომა", error: error.message });
  }
});

// GET /phones/:id - კონკრეტული ტელეფონის წამოღება ID-ით
app.get("/phones/:id", async (req, res) => {
  try {
    const phone = await Phone.findById(req.params.id);
    if (!phone) {
      return res.status(404).json({ message: "ტელეფონი ვერ მოიძებნა" });
    }
    res.status(200).json(phone);
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ message: "არასწორი ID ფორმატი" });
    }
    res.status(500).json({ message: "სერვერის შეცდომა", error: error.message });
  }
});

// POST /phones - ახალი ტელეფონის შექმნა
app.post("/phones", async (req, res) => {
  try {
    const newPhone = await Phone.create(req.body);
    res.status(201).json(newPhone);
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: "ვალიდაციის შეცდომა", error: error.message });
    }
    res.status(500).json({ message: "სერვერის შეცდომა", error: error.message });
  }
});

// PUT /phones/:id - ტელეფონის განახლება
app.put("/phones/:id", async (req, res) => {
  try {
    const updatedPhone = await Phone.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedPhone) {
      return res.status(404).json({ message: "ტელეფონი ვერ მოიძებნა" });
    }

    res.status(200).json(updatedPhone);
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ message: "არასწორი ID ფორმატი" });
    }
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: "ვალიდაციის შეცდომა", error: error.message });
    }
    res.status(500).json({ message: "სერვერის შეცდომა", error: error.message });
  }
});

// DELETE /phones/:id - ტელეფონის წაშლა
app.delete("/phones/:id", async (req, res) => {
  try {
    const deletedPhone = await Phone.findByIdAndDelete(req.params.id);

    if (!deletedPhone) {
      return res.status(404).json({ message: "ტელეფონი ვერ მოიძებნა" });
    }

    res.status(200).json({ message: "ტელეფონი წარმატებით წაიშალა", data: deletedPhone });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ message: "არასწორი ID ფორმატი" });
    }
    res.status(500).json({ message: "სერვერის შეცდომა", error: error.message });
  }
});

// connectDB-ის გამოძახება სერვერის გაშვებამდე
const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error(`Failed to start server: ${error.message}`);
  }
};

startServer();
