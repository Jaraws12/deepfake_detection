import { useState } from "react";
import axios from "axios";

function App() {

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);

  const [prediction, setPrediction] = useState("");
  const [confidence, setConfidence] = useState("");

  const handleFileChange = (e) => {

    const selectedFile = e.target.files[0];

    setFile(selectedFile);

    setPreview(URL.createObjectURL(selectedFile));
  };

  const handleUpload = async () => {

    if (!file) return;

    const formData = new FormData();

    formData.append("file", file);

    try {

      const response = await axios.post(
        "http://127.0.0.1:8000/predict",
        formData
      );

      setPrediction(response.data.prediction);

      setConfidence(response.data.confidence.toFixed(2));

    } catch (error) {

      console.log(error);
    }
  };

  return (

    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Arial",
        gap: "20px",
      }}
    >

      <h1>DeepFake Detection System</h1>

      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
      />

      {
        preview && (
          <img
            src={preview}
            alt="preview"
            width="300"
            style={{
              borderRadius: "10px"
            }}
          />
        )
      }

      <button
        onClick={handleUpload}
        style={{
          padding: "10px 20px",
          cursor: "pointer",
        }}
      >
        Detect
      </button>

      {
        prediction && (
          <div
            style={{
              padding: "20px",
              border: "1px solid gray",
              borderRadius: "10px",
            }}
          >
            <h2>Prediction: {prediction}</h2>

            <h3>Confidence: {confidence}%</h3>
          </div>
        )
      }

    </div>
  );
}

export default App;