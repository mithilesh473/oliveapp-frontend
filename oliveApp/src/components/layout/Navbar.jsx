import OliveIcon from "../ui/OliveIcon";
import Button from "../ui/Button";
import { NAV_LINKS } from "../../constants/data";

const ChevronIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
    <path d="M3 4.5L6 7.5L9 4.5" stroke="#2a2a2a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 48px",
        height: "64px",
        background: "#f5f3ee",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
        <OliveIcon />
        <span
          style={{
            fontSize: "22px",
            fontWeight: "800",
            color: "#2d5a27",
            fontFamily: "'Georgia', serif",
            letterSpacing: "-0.5px",
          }}
        >
          olive
        </span>
      </div>

      {/* Nav Links */}
      <div style={{ display: "flex", alignItems: "center", gap: "32px" }}>
        {NAV_LINKS.map((item) => (
          <div
            key={item.label}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "4px",
              fontSize: "14px",
              color: "#2a2a2a",
              cursor: "pointer",
              fontFamily: "system-ui, sans-serif",
              fontWeight: "500",
              letterSpacing: "0.01em",
            }}
          >
            {item.label}
            {item.hasDropdown && <ChevronIcon />}
          </div>
        ))}
      </div>

      {/* Auth */}
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <span
          style={{
            fontSize: "14px",
            color: "#2a2a2a",
            cursor: "pointer",
            fontFamily: "system-ui, sans-serif",
            fontWeight: "500",
          }}
        >
          Sign in
        </span>
        <Button variant="nav">
          Get Olive
          <span
            style={{
              background: "rgba(255,255,255,0.2)",
              borderRadius: "50%",
              width: "20px",
              height: "20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "12px",
            }}
          >
            →
          </span>
        </Button>
      </div>
    </nav>
  );
}