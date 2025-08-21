import React, { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";
import "./Upload.css"; 

function Upload({ user }) {
  const [file, setFile] = useState(null);
  const navigate = useNavigate();

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return alert("Please select a file");

    const formData = new FormData();
    formData.append("file", file);

    try {
      await api.post(`/upload/${user.user_id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("File uploaded successfully!");
      navigate("/files");
    } catch (err) {
      alert("Error uploading file");
    }
  };

  return (
    <div className="upload-container">
      <div className="upload-box">
        <h2>Upload File</h2>
        <form onSubmit={handleUpload}>
          <input
            type="file"
            accept=".pdf,.png"
            onChange={(e) => setFile(e.target.files[0])}
            className="upload-input"
          />
          <button type="submit" className="btn upload-btn">
            Upload
          </button>
           <button
              type="button"
              className="btn upload-btn"
              onClick={() => navigate("/files")}
            >
              My Files
            </button>
        </form>
      </div>
    </div>
  );
}

export default Upload;
