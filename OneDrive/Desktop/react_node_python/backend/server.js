import express from "express";
import cors from "cors";
import fetch from "node-fetch";

const app = express();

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

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
