import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DocumentPage from "./pages/DocumentPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<DocumentPage />} />
      </Routes>
    </Router>
  );
}

export default App;
