export default function SideCard({ offset = 20, opacity = 0.5 }) {
  return (
    <div
      style={{
        width: "80px",
        height: "130px",
        background: "#fff",
        borderRadius: "18px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.10)",
        opacity,
        transform: `translateY(${offset}px)`,
        flexShrink: 0,
        border: "1px solid #f0f0f0",
      }}
    />
  );
}