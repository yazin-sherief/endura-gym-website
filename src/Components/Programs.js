function Programs() {
  return (
    <section
      id="programs"
      style={{ padding: "60px 20px", textAlign: "center" }}
    >
      <h2 style={{ fontSize: "40px", marginBottom: "40px" }}>
        Our <span style={{ color: "#caac00" }}>Programs</span>
      </h2>

      <div
        style={{
          display: "flex",
          gap: "24px",
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        <ProgramCard
          title="Strength Training"
          desc="Build muscle and increase power with guided workouts."
        />
        <ProgramCard
          title="Cardio Training"
          desc="Burn calories efficiently with HIIT and cardio plans."
        />
        <ProgramCard
          title="Yoga & Zumba"
          desc="Improve flexibility, balance, weight-loss and recovery."
        />
      </div>
    </section>
  );
}

function ProgramCard({ title, desc }) {
  return (
    <div
      style={{
        background: "#1b1b1b",
        padding: "24px",
        borderRadius: "10px",
        width: "260px",
      }}
    >
      <h3 style={{ marginBottom: "12px" }}>{title}</h3>
      <p style={{ color: "#bbb" }}>{desc}</p>
    </div>
  );
}

export default Programs;
