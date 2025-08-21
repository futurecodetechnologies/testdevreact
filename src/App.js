import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Upload from "./components/Upload";
import FileList from "./components/FileList";

function App() {
  const [user, setUser] = useState(null);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login setUser={setUser} />} />
        <Route path="/upload" element={user ? <Upload user={user} /> : <Login setUser={setUser} />} />
        <Route path="/files" element={user ? <FileList user={user} /> : <Login setUser={setUser} />} />
      </Routes>
    </Router>
  );
}

export default App;
