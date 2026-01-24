import express from "express";
import cors from "cors";
import fetch from "node-fetch";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/api/dog/:breed", async (req, res) => {
  const { breed } = req.params;

  try {
    const response = await fetch(
      `https://dog.ceo/api/breed/${breed.toLowerCase()}/images/random/3`
    );
    const data = await response.json();

    if (data.status !== "success") {
      return res.status(404).json({ error: "Breed not found" });
    }

    res.json({
      breed,
      images: data.message,
    });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Backend running on port ${PORT}`);
});
