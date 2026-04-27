const buttonStyles = {
  base: {
    border: "none",
    borderRadius: "50px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    fontFamily: "system-ui, sans-serif",
    fontWeight: "600",
    letterSpacing: "0.01em",
    transition: "all 0.2s ease",
  },
  primary: {
    background: "#2d5a27",
    color: "#fff",
    padding: "14px 28px",
    fontSize: "15px",
    gap: "10px",
  },
  ghost: {
    background: "transparent",
    color: "#2a2a2a",
    padding: "14px 0",
    fontSize: "15px",
    fontWeight: "500",
    gap: "8px",
  },
  nav: {
    background: "#2d5a27",
    color: "#fff",
    padding: "10px 22px",
    fontSize: "14px",
    gap: "8px",
  },
};

export default function Button({ variant = "primary", children, onClick, style = {} }) {
  const combined = {
    ...buttonStyles.base,
    ...buttonStyles[variant],
    ...style,
  };

  return (
    <button style={combined} onClick={onClick}>
      {children}
    </button>
  );
}