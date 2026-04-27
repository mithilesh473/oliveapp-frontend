export default function PhoneMockup() {
  return (
    <div
      style={{
        position: "relative",
        width: "220px",
        height: "420px",
        background: "#fff",
        borderRadius: "32px",
        boxShadow: "0 30px 80px rgba(0,0,0,0.18), 0 2px 8px rgba(0,0,0,0.08)",
        overflow: "hidden",
        border: "2px solid #e8e8e8",
        flexShrink: 0,
      }}
    >
      {/* Notch */}
      <div
        style={{
          width: "80px",
          height: "18px",
          background: "#1a1a1a",
          borderRadius: "0 0 14px 14px",
          margin: "0 auto",
          display: "block",
        }}
      />

      {/* Product image */}
      <div
        style={{
          width: "100%",
          height: "120px",
          background: "linear-gradient(135deg, #f5f0e8 0%, #e8ddd0 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: "80px",
            height: "80px",
            background: "linear-gradient(135deg, #c9a96e 0%, #a87c4f 100%)",
            borderRadius: "8px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            flexDirection: "column",
            gap: "4px",
          }}
        >
          <div style={{ width: "50px", height: "6px", background: "rgba(255,255,255,0.4)", borderRadius: "3px" }} />
          <div style={{ width: "40px", height: "6px", background: "rgba(255,255,255,0.3)", borderRadius: "3px" }} />
          <div style={{ width: "45px", height: "6px", background: "rgba(255,255,255,0.35)", borderRadius: "3px" }} />
          <div style={{ fontSize: "18px", marginTop: "2px" }}>🫒</div>
        </div>
      </div>

      {/* Product details */}
      <div style={{ padding: "12px 14px 0" }}>
        <div
          style={{
            fontFamily: "'Georgia', serif",
            fontWeight: "700",
            fontSize: "13px",
            color: "#1a1a1a",
            lineHeight: "1.3",
            marginBottom: "3px",
          }}
        >
          Fig and Olive Crackers, Fig<br />and Olive
        </div>
        <div style={{ fontSize: "10px", color: "#666", marginBottom: "8px" }}>Lesley Stowe</div>

        {/* Score row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "10px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <div
              style={{
                background: "#e8453c",
                color: "#fff",
                borderRadius: "50%",
                width: "22px",
                height: "22px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "9px",
                fontWeight: "800",
              }}
            >
              ●
            </div>
            <div>
              <span style={{ fontWeight: "800", fontSize: "14px", color: "#e8453c" }}>46/100</span>
              <div style={{ fontSize: "9px", color: "#e8453c", fontWeight: "600" }}>Avoid</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: "10px" }}>
            <span style={{ fontSize: "14px", cursor: "pointer" }}>🤍</span>
            <span style={{ fontSize: "14px", cursor: "pointer" }}>↗</span>
          </div>
        </div>

        {/* Oliver Says */}
        <div
          style={{
            background: "#f8f6f2",
            borderRadius: "10px",
            padding: "8px 10px",
            lineHeight: "1.5",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "5px", marginBottom: "4px" }}>
            <span style={{ fontSize: "12px" }}>🧑‍🍳</span>
            <span style={{ fontWeight: "700", fontSize: "10px" }}>Oliver Says:</span>
          </div>
          <p style={{ margin: 0, color: "#555", fontSize: "8.5px", lineHeight: "1.5" }}>
            "This product's low score mainly comes from the processed sugars, like honey and brown sugar,
            which can impact your family's health when consumed frequently, especially for kids who are
            still developing. Additionally, there are several additives that aren't ideal for your goal
            of avoiding processed foods, making this a choice to consider more carefully."
          </p>
        </div>

        {/* Breakdown */}
        <div
          style={{
            marginTop: "8px",
            fontSize: "10px",
            fontWeight: "700",
            color: "#1a1a1a",
            borderTop: "1px solid #eee",
            paddingTop: "8px",
          }}
        >
          Breakdown
        </div>
      </div>
    </div>
  );
}