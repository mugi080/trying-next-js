"use client";

import React from "react";

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#000000",
        color: "#ffffff",
        padding: "20px 0",
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 20px" }}>
        <p>&copy; {new Date().getFullYear()} MyApp. All rights reserved.</p>
        <p>
          <a href="#" style={{ color: "#ffffff", textDecoration: "underline" }}>
            Privacy Policy
          </a>{" "}
          |{" "}
          <a href="#" style={{ color: "#ffffff", textDecoration: "underline" }}>
            Terms of Service
          </a>
        </p>
      </div>
    </footer>
  );
}
