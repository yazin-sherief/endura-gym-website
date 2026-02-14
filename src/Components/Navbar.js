function Navbar() {
  function scrollToSection(id) {
    const section = document.getElementById(id);
    section.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <nav className="navbar">
      <h1>ENDURA</h1>

      <ul>
        <li onClick={() => scrollToSection("programs")}>Programs</li>
        <li onClick={() => scrollToSection("pricing")}>Pricing</li>
        <li onClick={() => scrollToSection("bmi")}>BMI</li>
      </ul>
    </nav>
  );
}

export default Navbar;
