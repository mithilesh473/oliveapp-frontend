import { AVATARS } from "../../constants/data";

export default function TrustBadge() {
  const emojis = ["👩", "👨", "👧", "🧔"];

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "32px" }}>
      <div style={{ display: "flex" }}>
        {AVATARS.map((avatar, i) => (
          <div
            key={i}
            style={{
              width: "30px",
              height: "30px",
              borderRadius: "50%",
              background: avatar.bg,
              border: "2px solid #f5f3ee",
              marginLeft: i === 0 ? 0 : "-8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: AVATARS.length - i,
              position: "relative",
            }}
          >
            {i < 4 ? (
              <span style={{ fontSize: "14px" }}>{emojis[i]}</span>
            ) : (
              <span style={{ color: "#555", fontWeight: "700", fontSize: "9px" }}>4+</span>
            )}
          </div>
        ))}
      </div>
      <span
        style={{
          fontSize: "13px",
          color: "#555",
          fontFamily: "system-ui, sans-serif",
          letterSpacing: "0.01em",
        }}
      >
        Trusted by thousands of healthy families
      </span>
    </div>
  );
}