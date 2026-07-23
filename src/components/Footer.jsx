import React from "react";
import "./Footer.css";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <p className="footer-text">
          © {year} Mi Aplicación de Tareas. Todos los derechos reservados.
        </p>

        <p className="footer-version">
          Organiza tus tareas de forma simple y eficiente.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
