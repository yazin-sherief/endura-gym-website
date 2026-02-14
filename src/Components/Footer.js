function Footer() {
  return (
    <footer
      style={{
        padding: "20px",
        textAlign: "center",
        background: "#000",
        color: "#bbb",
        fontSize: "14px",
      }}
    >
      © {new Date().getFullYear()} ENDURA GYM. All rights reserved.
    </footer>
  );
}

export default Footer;
