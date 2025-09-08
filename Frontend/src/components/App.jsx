import React, { useState, useEffect } from "react";
import Header from "./Header";
import Gallery from "./Gallery";
import Uploader from "./Uploader";
import UserAuth from "./UserAuth";
import AIImageGenerator from "./AIImageGenerator";
import ColorPaletteEditor from "./ColorPaletteEditor";
import VectorSearch from "./VectorSearch";

// Mock data for images
const mockImages = [
  {
    id: 1,
    url: "https://images.pexels.com/photos/1133957/pexels-photo-1133957.jpeg?auto=compress&cs=tinysrgb&w=800",
    title: "Mountain Landscape",
    caption: "Beautiful mountain view during sunset",
    altText: "Mountain landscape with orange sunset",
    tags: ["nature", "mountain", "sunset"],
    userId: "user1",
  },
  {
    id: 2,
    url: "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=800",
    title: "City Architecture",
    caption: "Modern city skyline with glass buildings",
    altText: "Modern glass buildings in downtown",
    tags: ["architecture", "city", "modern"],
    userId: "user1",
  },
  {
    id: 3,
    url: "https://images.pexels.com/photos/302743/pexels-photo-302743.jpeg?auto=compress&cs=tinysrgb&w=800",
    title: "Ocean Waves",
    caption: "Peaceful ocean waves at dawn",
    altText: "Ocean waves during sunrise",
    tags: ["ocean", "waves", "peaceful"],
    userId: "user2",
  },
  {
    id: 4,
    url: "https://images.pexels.com/photos/1591447/pexels-photo-1591447.jpeg?auto=compress&cs=tinysrgb&w=800",
    title: "Forest Path",
    caption: "Mystical forest path in morning light",
    altText: "Forest path with sunlight streaming through trees",
    tags: ["forest", "path", "nature"],
    userId: "user1",
  },
  {
    id: 5,
    url: "https://images.pexels.com/photos/1308881/pexels-photo-1308881.jpeg?auto=compress&cs=tinysrgb&w=800",
    title: "Urban Street",
    caption: "Busy urban street scene",
    altText: "Busy city street with pedestrians",
    tags: ["urban", "street", "people"],
    userId: "user2",
  },
  {
    id: 6,
    url: "https://images.pexels.com/photos/1005644/pexels-photo-1005644.jpeg?auto=compress&cs=tinysrgb&w=800",
    title: "Desert Dunes",
    caption: "Golden sand dunes at sunset",
    altText: "Sand dunes in desert landscape",
    tags: ["desert", "sand", "golden"],
    userId: "user1",
  },
  {
    id: 7,
    url: "https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=compress&cs=tinysrgb&w=800",
    title: "Abstract Art",
    caption: "Colorful abstract painting",
    altText: "Abstract art with vibrant colors",
    tags: ["abstract", "art", "colorful"],
    userId: "user1",
  },
  {
    id: 8,
    url: "https://images.pexels.com/photos/1166209/pexels-photo-1166209.jpeg?auto=compress&cs=tinysrgb&w=800",
    title: "Vintage Car",
    caption: "Classic vintage automobile",
    altText: "Red vintage car from the 1960s",
    tags: ["vintage", "car", "classic"],
    userId: "user2",
  },
];

function App() {
  const [page, setPage] = useState("gallery");
  const [user, setUser] = useState(null);
  const [images, setImages] = useState(mockImages);
  const [theme, setTheme] = useState({
    primary: "#3B82F6",
    secondary: "#64748B",
    accent: "#10B981",
    background: "#FFFFFF",
    text: "#1F2937",
  });

  // Apply theme to CSS variables
  useEffect(() => {
    const root = document.documentElement;
    Object.entries(theme).forEach(([key, value]) => {
      root.style.setProperty(`--color-${key}`, value);
    });
  }, [theme]);

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("galleryUser");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    // Load saved theme
    const savedTheme = localStorage.getItem("galleryTheme");
    if (savedTheme) {
      setTheme(JSON.parse(savedTheme));
    }
  }, []);

  // Save theme to localStorage when it changes
  useEffect(() => {
    localStorage.setItem("galleryTheme", JSON.stringify(theme));
  }, [theme]);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem("galleryUser", JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("galleryUser");
    setPage("gallery");
  };

  const handleImageUpload = (newImages) => {
    const imagesWithIds = newImages.map((img) => ({
      ...img,
      id: Date.now() + Math.random(),
      userId: user?.id || "guest",
    }));
    setImages((prev) => [...imagesWithIds, ...prev]);
  };

  const handleImageUpdate = (imageId, updates) => {
    setImages((prev) =>
      prev.map((img) => (img.id === imageId ? { ...img, ...updates } : img))
    );
  };

  const handleImageDelete = (imageId) => {
    setImages((prev) => prev.filter((img) => img.id !== imageId));
  };

  const renderPage = () => {
    switch (page) {
      case "gallery":
        return (
          <Gallery
            images={images}
            onImageUpdate={handleImageUpdate}
            onImageDelete={handleImageDelete}
            currentUser={user}
            theme={theme}
          />
        );
      case "uploader":
        return user ? (
          <Uploader onUpload={handleImageUpload} theme={theme} />
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600 mb-4">Please log in to upload images</p>
            <button
              onClick={() => setPage("auth")}
              className="text-white px-6 py-2 rounded-lg transition-colors"
              style={{ backgroundColor: theme.primary }}
            >
              Log In
            </button>
          </div>
        );
      case "profile":
        return user ? (
          <div className="max-w-2xl mx-auto p-6">
            <h2
              className="text-2xl font-bold mb-6"
              style={{ color: theme.text }}
            >
              Profile
            </h2>
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h3
                className="text-lg font-semibold mb-2"
                style={{ color: theme.text }}
              >
                User Information
              </h3>
              <p>
                <strong>Username:</strong> {user.username}
              </p>
              <p>
                <strong>Email:</strong> {user.email}
              </p>
              <p>
                <strong>User ID:</strong> {user.id}
              </p>
            </div>
            <div className="grid gap-6">
              <AIImageGenerator onImagesGenerated={handleImageUpload} />
              <VectorSearch images={images} />
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600 mb-4">
              Please log in to view your profile
            </p>
            <button
              onClick={() => setPage("auth")}
              className="text-white px-6 py-2 rounded-lg transition-colors"
              style={{ backgroundColor: theme.primary }}
            >
              Log In
            </button>
          </div>
        );
      case "auth":
        return (
          <UserAuth
            onLogin={handleLogin}
            onBack={() => setPage("gallery")}
            theme={theme}
          />
        );
      default:
        return <Gallery images={images} theme={theme} />;
    }
  };

  return (
    <div
      className="min-h-screen font-inter"
      style={{ backgroundColor: theme.background }}
    >
      <Header
        currentPage={page}
        onPageChange={setPage}
        user={user}
        onLogout={handleLogout}
        theme={theme}
      />
      <main className="container mx-auto px-4 py-8">{renderPage()}</main>

      {/* Chrome-style floating theme customizer */}
      <ColorPaletteEditor
        theme={theme}
        onThemeChange={setTheme}
        floating={true}
      />
    </div>
  );
}

export default App;
