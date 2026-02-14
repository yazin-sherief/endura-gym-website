function CTA() {
  return (
    <section
      style={{
        padding: "80px 20px",
        textAlign: "center",
        background: "#caac00",
        color: "white",
      }}
    >
      <h2 style={{ fontSize: "42px", marginBottom: "16px" }}>
        Ready to Transform Your Body?
      </h2>

      <p style={{ fontSize: "18px", marginBottom: "24px" }}>
        Join today and get a free personal training session.
      </p>

      <button
        style={{
          background: "black",
          color: "white",
          padding: "14px 36px",
          fontSize: "18px",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        Get Started
      </button>
    </section>
  );
}

export default CTA;
