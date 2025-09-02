// src/App.tsx
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import AuthPage from "./AuthPage";
import { useState } from "react";
import PostDetail from "./pages/PostDetails";
import Footer from "./components/Footer";
import CreatePostPage from "./pages/CreatePostPage";

import React from "react";
function PrivateRoute({ children }: { children: React.ReactNode }) {
  const [isAuthenticated] = useState(true); // This should come from context/provider in real apps
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
}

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
          <Route
            path="/post/:id"
            element={
              <PrivateRoute>
                <PostDetail />
              </PrivateRoute>
            }
          />
          <Route
            path="/login"
            element={
              <AuthPage
                isAuthenticated={isAuthenticated}
                login={handleLogin}
                logout={handleLogout}
              />
            }
          />
          <Route
            path="/write"
            element={
              <PrivateRoute>
                <CreatePostPage />
              </PrivateRoute>
            }
          />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;
