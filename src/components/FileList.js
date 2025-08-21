import React, { useEffect, useState } from "react";
import api from "../api";
import "./FileList.css"; 

function FileList({ user }) {
  const [files, setFiles] = useState([]);

  useEffect(() => {
    if (user) {
      api.get(`/files/${user.user_id}`).then((res) => setFiles(res.data));
    }
  }, [user]);

  const handleDownload = (fileId) => {
    window.open(`http://localhost:5000/download/${user.user_id}/${fileId}`, "_blank");
  };

  return (
    <div className="filelist-container">
      <div className="filelist-box">
        <h2>My Files</h2>
        {files.length === 0 ? (
          <p>No files uploaded yet.</p>
        ) : (
          <ul className="file-list">
            {files.map((file) => (
              <li key={file.file_id} className="file-item">
                <div className="file-info">
                  <span className="file-name">{file.original_name}</span>
                  <span className="file-type">({file.file_type})</span>
                </div>
                <button
                  onClick={() => handleDownload(file.file_id)}
                  className="btn download-btn"
                >
                  Download
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default FileList;
