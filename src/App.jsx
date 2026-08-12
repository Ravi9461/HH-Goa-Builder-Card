import { useEffect, useState } from "react";
import "./index.css";

import UploadBox from "./components/UploadBox";
import UserForm from "./components/UserForm";

import { generateBuilderCard } from "./utils/canvasGenerator";
import { downloadImage } from "./utils/downloadImage";
import { shareOnX } from "./utils/xShare";


function App() {

  // =========================
  // Image State
  // =========================

  const [image, setImage] = useState(null);
  const [generatedCard, setGeneratedCard] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationError, setGenerationError] = useState("");


  // =========================
  // Form State
  // =========================

  const [formData, setFormData] = useState({
    name: "",
    role: "",
    builderTitle: "",
  });


  // =========================
  // Image Handler
  // =========================

  const handleImageSelect = (imageData) => {
    setImage(imageData);
  };


  // =========================
  // Form Handler
  // =========================

  const handleFormChange = (event) => {

    const {
      name,
      value,
    } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

  };
  const handleGenerateCard = async () => {
    setGenerationError("");

    if (!image) {
      setGenerationError("Please upload your photo first.");
      return;
    }

    if (!formData.name.trim()) {
      setGenerationError("Please enter your full name.");
      return;
    }

    if (!formData.role.trim()) {
      setGenerationError("Please enter your stack or role.");
      return;
    }

    if (!formData.builderTitle.trim()) {
      setGenerationError("Please enter your builder title.");
      return;
    }

    setIsGenerating(true);

    try {
      const result = await generateBuilderCard({
        imageUrl: image.url,
        name: formData.name.trim(),
        role: formData.role.trim(),
        builderTitle: formData.builderTitle.trim(),
      });

      setGeneratedCard(result);

    } catch (error) {
      console.error(error);

      setGenerationError(
        "Something went wrong while generating your card. Please try again."
      );

    } finally {
      setIsGenerating(false);
    }
  };
  const handleDownload = () => {
    if (!generatedCard) {
      return;
    }

    const safeName =
      formData.name
        .trim()
        .replace(/[^a-zA-Z0-9]+/g, "-")
        .replace(/^-|-$/g, "") || "Builder";

    const fileName =
      `HH-Goa-2026-Builder-Card-${safeName}.png`;

    downloadImage(
      generatedCard,
      fileName
    );
  };
  const handleStartAgain = () => {
    setImage(null);

    setGeneratedCard(null);

    setGenerationError("");

    setFormData({
      name: "",
      role: "",
      builderTitle: "",
    });
  };

  // =========================
  // Cleanup Image URL
  // =========================

  useEffect(() => {

    return () => {

      if (image?.url) {
        URL.revokeObjectURL(image.url);
      }

    };

  }, [image]);


  return (

    <div className="app">


      {/* =========================
          HEADER
      ========================= */}

      <header className="header">

        <div className="brand">

          <span className="brand-mark">
            HH
          </span>

          <span className="brand-text">
            GOA 2026
          </span>

        </div>


        <div className="header-badge">
          BUILDER CARD
        </div>

      </header>



      {/* =========================
          MAIN
      ========================= */}

      <main className="main">

        <section className="hero">


          {/* =========================
              LEFT SIDE
          ========================= */}

          <div className="hero-content">


            <p className="eyebrow">
              HH GOA 2026
            </p>


            <h1>
              Create your
              <span> Builder Card.</span>
            </h1>


            <p className="hero-description">

              Upload your photo, add your builder details,
              and create a personalized HH Goa 2026 card
              ready to share with the world.

            </p>


            {/* Upload */}

            <div className="upload-section">

              <UploadBox
                onImageSelect={handleImageSelect}
              />

              {image && (
                <button
                  className="change-photo-button"
                  onClick={() => {
                    setImage(null);
                    setGeneratedCard(null);
                  }}
                >
                  Change Photo
                </button>
              )}

            </div>


            {/* Form */}

            <UserForm
              formData={formData}
              onChange={handleFormChange}
            />
            <button
              className="generate-button"
              onClick={handleGenerateCard}
              disabled={isGenerating}
            >
              {isGenerating
                ? "Generating..."
                : "Generate Builder Card →"}
            </button>

            {generationError && (
              <p className="generation-error">
                {generationError}
              </p>
            )}


          </div>



          {/* =========================
              RIGHT SIDE
          ========================= */}

          <div className="preview-area">


            <div className="builder-card">


              {/* Card Top */}

              <div className="card-top">

                <span>
                  HH GOA
                </span>

                <span>
                  2026
                </span>

              </div>



              {/* Photo */}

              <div className="photo-container">

                {image ? (

                  <img
                    src={image.url}
                    alt="Uploaded profile"
                    className="uploaded-photo"
                  />

                ) : (

                  <div className="photo-placeholder">

                    <div className="placeholder-icon">
                      +
                    </div>

                    <p>
                      Your Photo
                    </p>

                  </div>

                )}

              </div>



              {/* Card Information */}

              <div className="card-info">


                <p className="card-label">
                  {formData.builderTitle || "BUILDER"}
                </p>


                <h2>
                  {formData.name || "YOUR NAME"}
                </h2>


                <p className="card-role">

                  {formData.role || "FULL STACK DEVELOPER"}

                </p>


              </div>



              {/* Footer */}

              <div className="card-footer">

                <span>
                  BUILDER CARD
                </span>

                <span>
                  #FrameInGoa
                </span>

              </div>


            </div>
            {generatedCard && (
              <div className="generated-result">

                <p className="generated-label">
                  GENERATED CARD · 1080 × 1350
                </p>


                <img
                  src={generatedCard}
                  alt="Generated HH Goa 2026 Builder Card"
                />


                <div className="result-actions">

                  <button
                    className="download-button"
                    onClick={handleDownload}
                  >
                    Download Builder Card
                    <span>↓</span>
                  </button>


                  <button
                    className="x-button"
                    onClick={shareOnX}
                  >
                    Share on X
                    <span>𝕏</span>
                  </button>


                  <button
                    className="start-again-button"
                    onClick={handleStartAgain}
                  >
                    Start Again
                    <span>↻</span>
                  </button>

                </div>

              </div>
            )}



          </div>


        </section>


      </main>



      {/* =========================
          FOOTER
      ========================= */}

      <footer className="footer">

        <p>
          HH Goa 2026 · Build something worth sharing.
        </p>

      </footer>


    </div>

  );

}


export default App;