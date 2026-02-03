import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Hero from "./components/hero/Hero";
import About from "./components/about/About";
import Skills from "./components/skills/Skills";
import Projects from "./components/projects/Projects";
import Contact from "./components/contact/Contact";
import Footer from "./components/layout/Footer";

import AdminLogin from "./pages/AdminLogin";
import AdminMessages from "./pages/AdminMessages";
import ProtectedRoute from "./components/ProtectedRoute";

import "./background.css";

export default function App() {
  return (
    <BrowserRouter>
      {/* 🔥 PREMIUM BACKGROUND */}
      <div className="bg-wrapper">
        <span className="blob blue"></span>
        <span className="blob purple"></span>
        <span className="blob cyan"></span>
      </div>

      <Routes>
        {/* 🌐 PUBLIC PORTFOLIO PAGE */}
        <Route
          path="/"
          element={
            <>
              <Navbar />
              <Hero />
              <About />
              <Skills />
              <Projects />
              <Contact />
              <Footer />
            </>
          }
        />

        {/* 🔐 ADMIN LOGIN */}
        <Route path="/admin-login" element={<AdminLogin />} />

        {/* 🧑‍💻 ADMIN DASHBOARD (PROTECTED) */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminMessages />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
