// src/App.tsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import AuthPage from "./AuthPage";
import { useState } from "react";
import PostDetail from "./pages/PostDetails";
import Footer from "./components/Footer";
import CreatePostPage from "./pages/CreatePostPage";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(true);

  const handleLogin = () => {
    setIsAuthenticated(true);
    // Redirect to homepage or dashboard
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    // Redirect to homepage
  };
  return (
    <Router>
      <Header isAuthenticated={isAuthenticated} onLogout={handleLogout} />
      <div className="min-h-screen bg-white">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/post/:id" element={<PostDetail />} />
          <Route path="/login" element={<AuthPage />} />
          <Route path="/write" element={<CreatePostPage />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;
