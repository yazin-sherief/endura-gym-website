function Pricing() {
  return (
    <section id="pricing" style={{ padding: "60px 20px", textAlign: "center" }}>
      <h2 style={{ fontSize: "40px", marginBottom: "40px" }}>
        Membership <span style={{ color: "#caac00" }}>Plans</span>
      </h2>

      <div
        style={{
          display: "flex",
          gap: "24px",
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        <Plan
          name="Basic"
          price="₹1000"
          features={["Gym Access", "Free Wi-Fi"]}
        />

        <Plan
          name="Pro"
          price="₹1999"
          popular
          features={["All Basic Features", "Personal Trainer", "Diet Plan"]}
        />

        <Plan
          name="Elite"
          price="₹2999"
          features={["All Pro Features", "24/7 Access", "Spa & Recovery"]}
        />
      </div>
    </section>
  );
}

function Plan({ name, price, features, popular }) {
  return (
    <div
      style={{
        background: popular ? "#caac00" : "#1b1b1b",
        padding: "30px",
        borderRadius: "10px",
        width: "260px",
        position: "relative",
      }}
    >
      {popular && (
        <span
          style={{
            position: "absolute",
            top: "-10px",
            right: "10px",
            background: "black",
            padding: "4px 10px",
            fontSize: "12px",
            borderRadius: "6px",
          }}
        >
          MOST POPULAR
        </span>
      )}

      <h3>{name}</h3>
      <h1 style={{ margin: "16px 0" }}>{price}/month</h1>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {features.map((item, index) => (
          <li key={index} style={{ marginBottom: "8px" }}>
            ✔ {item}
          </li>
        ))}
      </ul>

      <button
        style={{
          marginTop: "20px",
          width: "100%",
          padding: "12px",
          background: "black",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        Choose Plan
      </button>
    </div>
  );
}

export default Pricing;
