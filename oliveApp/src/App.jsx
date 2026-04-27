import Navbar from "./components/layout/Navbar";
import HeroSection from "./components/sections/HeroSection";

export default function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5f3ee",
        fontFamily: "'Georgia', serif",
        color: "#1a1a1a",
      }}
    >
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #f5f3ee; }
        button:hover { opacity: 0.9; transform: translateY(-1px); transition: all 0.2s ease; }
      `}</style>

      <Navbar />
      <HeroSection />
    </div>
  );
}