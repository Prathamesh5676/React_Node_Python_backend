import { useState } from "react";

function App() {
  // 🐶 Dog state (Node backend :5000)
  const [dogBreed, setDogBreed] = useState("");
  const [dogData, setDogData] = useState(null);
  const [dogError, setDogError] = useState("");

  // 🐱 Cat state (Flask backend :8000)
  const [catBreed, setCatBreed] = useState("");
  const [catData, setCatData] = useState(null);
  const [catError, setCatError] = useState("");

  // 🐶 Dog search (Node)
  const searchDog = async () => {
    setDogError("");
    setDogData(null);

    try {
      const res = await fetch(
        `https://react-node-python-backend-1.onrender.com/api/dog/${dogBreed}`
      );
      const result = await res.json();

      if (!res.ok) {
        setDogError(result.error || "Dog not found");
      } else {
        setDogData(result);
      }
    } catch {
      setDogError("Dog backend not reachable");
    }
  };

  // 🐱 Cat search (Flask)
  const searchCat = async () => {
    setCatError("");
    setCatData(null);

    try {
      const res = await fetch(
        `https://react-node-python-backend.onrender.com/api/cat/${catBreed}`
      );
      const result = await res.json();

      if (!res.ok) {
        setCatError(result.error || "Cat not found");
      } else {
        setCatData(result);
      }
    } catch {
      setCatError("Cat backend not reachable");
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-around",
        marginTop: "40px",
      }}
    >
      {/* 🐶 DOG SECTION */}
      <div style={{ width: "45%", textAlign: "center" }}>
        <h2>🐶 Dog Breed Info</h2>

        <input
          value={dogBreed}
          onChange={(e) => setDogBreed(e.target.value)}
          placeholder="Enter dog breed"
          style={{ padding: "10px", width: "250px" }}
        />

        <br /><br />

        <button onClick={searchDog}>Search Dog</button>

        {dogError && <p style={{ color: "red" }}>{dogError}</p>}

        {dogData && (
          <>
            <h3>{dogData.breed.toUpperCase()}</h3>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "10px",
                flexWrap: "wrap",
              }}
            >
              {dogData.images.map((img, i) => (
                <img key={i} src={img} width="140" />
              ))}
            </div>
          </>
        )}
      </div>

      {/* 🐱 CAT SECTION */}
      <div style={{ width: "45%", textAlign: "center" }}>
        <h2>🐱 Cat Breed Info</h2>

        <input
          value={catBreed}
          onChange={(e) => setCatBreed(e.target.value)}
          placeholder="Enter cat breed (e.g. beng)"
          style={{ padding: "10px", width: "250px" }}
        />

        <br /><br />

        <button onClick={searchCat}>Search Cat</button>

        {catError && <p style={{ color: "red" }}>{catError}</p>}

        {catData && (
          <>
            <h3>{catData.breed.toUpperCase()}</h3>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "10px",
                flexWrap: "wrap",
              }}
            >
              {catData.images.map((img, i) => (
                <img key={i} src={img} width="140" />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
