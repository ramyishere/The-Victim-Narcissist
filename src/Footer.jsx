import "bootstrap/dist/css/bootstrap.min.css";

const Footer = () => {
  return (
    <footer
      style={{
        background: "rgba(255,255,255,0.3)",
        backdropFilter: "blur(1px)",
        padding: "1rem 0",
        textAlign: "center",
        marginTop: "2rem",
        borderRadius: "2rem",
        width: "22rem",
        marginRight: "auto",
        marginLeft: "auto",
      }}
    >
      <h1
        style={{
          fontSize: "1rem",
          margin: 0,
        }}
      >
        CopyRight © 2025 | All Rights Reserved To{" "}
        <span>
          <a
            href="https://www.linkedin.com/in/ramy-ahmed-65b2992bb"
            style={{ textDecoration: "none", color: "#780313" }}
            target="_blank"
          >
            Ramy Ahmed
          </a>
        </span>
      </h1>
    </footer>
  );
};

export default Footer;
