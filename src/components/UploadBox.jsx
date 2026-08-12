import { useRef, useState } from "react";

function UploadBox({ onImageSelect }) {
  const inputRef = useRef(null);
  const [error, setError] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (file) => {
    setError("");

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("Please upload a JPG, JPEG, PNG or WebP image.");
      return;
    }

    // 10 MB limit
    if (file.size > 10 * 1024 * 1024) {
      setError("Image size should be less than 10 MB.");
      return;
    }

    const imageURL = URL.createObjectURL(file);

    onImageSelect({
      file,
      url: imageURL,
    });
  };

  const handleInputChange = (event) => {
    const file = event.target.files?.[0];

    if (file) {
      handleFile(file);
    }
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);

    const file = event.dataTransfer.files?.[0];

    if (file) {
      handleFile(file);
    }
  };

  const openFilePicker = () => {
    inputRef.current?.click();
  };

  return (
    <div className="upload-wrapper">

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleInputChange}
        hidden
      />

      <div
        className={`upload-box ${isDragging ? "dragging" : ""}`}
        onClick={openFilePicker}
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => {
          setIsDragging(false);
        }}
        onDrop={handleDrop}
      >

        <div className="upload-icon">
          ↑
        </div>

        <h3>
          Upload your photo
        </h3>

        <p>
          Drag & drop your image here
        </p>

        <span>
          or click to browse
        </span>

        <small>
          JPG, PNG, JPEG or WebP · Max 10 MB
        </small>

      </div>

      {error && (
        <p className="upload-error">
          {error}
        </p>
      )}

    </div>
  );
}

export default UploadBox;