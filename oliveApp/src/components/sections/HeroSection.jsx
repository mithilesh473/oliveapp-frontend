import TrustBadge from "../ui/TrustBadge";
import Button from "../ui/Button";
import AppleIcon from "../ui/AppleIcon";
import PhoneMockup from "../ui/PhoneMockup";
import SideCard from "../ui/SideCard";

export default function HeroSection() {
  return (
    <main
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        paddingTop: "48px",
      }}
    >
      <TrustBadge />

      <h1
        style={{
          fontSize: "clamp(52px, 8vw, 80px)",
          fontWeight: "900",
          color: "#1c3a18",
          lineHeight: "1.05",
          letterSpacing: "-2px",
          maxWidth: "780px",
          margin: "0 auto 28px",
          fontFamily: "'Georgia', serif",
        }}
      >
        The Safest Way to<br />Shop for Groceries
      </h1>

      <p
        style={{
          fontSize: "16px",
          color: "#444",
          lineHeight: "1.7",
          maxWidth: "420px",
          margin: "0 auto 40px",
          fontFamily: "system-ui, sans-serif",
          fontWeight: "400",
        }}
      >
        Use the Olive Food Scanner App to Instantly Eliminate Harmful Ingredients
        from Your Family's Diet and Get Expert-Backed Food Insights
      </p>

      {/* CTA Buttons */}
      <div style={{ display: "flex", alignItems: "center", gap: "24px", marginBottom: "60px" }}>
        <Button variant="primary">
          <AppleIcon />
          Download for iOS
        </Button>
        <Button variant="ghost">
          Join the Olive Community
          <span style={{ fontSize: "18px" }}>→</span>
        </Button>
      </div>

      {/* Phone mockup carousel */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          gap: "16px",
          width: "100%",
          maxWidth: "700px",
          margin: "0 auto",
        }}
      >
        <SideCard offset={40} opacity={0.35} />
        <SideCard offset={20} opacity={0.6} />
        <PhoneMockup />
        <SideCard offset={20} opacity={0.6} />
        <SideCard offset={40} opacity={0.35} />
      </div>
    </main>
  );
}