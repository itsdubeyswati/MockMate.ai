import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Upload from "./pages/Upload";
import Analysis from "./pages/Analysis";
import Interview from "./pages/Interview";
import Results from "./pages/Results";

function App() {
  const [sessionId, setSessionId] = useState(null);

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/upload"
            element={<Upload setSessionId={setSessionId} />}
          />
          <Route
            path="/analysis"
            element={<Analysis sessionId={sessionId} />}
          />
          <Route
            path="/interview"
            element={<Interview sessionId={sessionId} />}
          />
          <Route path="/results" element={<Results sessionId={sessionId} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
