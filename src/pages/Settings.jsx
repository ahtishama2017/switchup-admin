import React from "react";

const Settings = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Settings ⚙️</h1>
      <p style={styles.text}>
        Manage your admin preferences, appearance, and notification options here.
      </p>

      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Theme</h3>
        <p style={styles.cardText}>Switch between light and dark mode.</p>
        <button style={styles.btn}>Toggle Theme</button>
      </div>

      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Notifications</h3>
        <p style={styles.cardText}>
          Control which alerts and updates you receive.
        </p>
        <button style={styles.btn}>Manage Notifications</button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: "30px",
    fontFamily: "'Poppins', sans-serif",
    backgroundColor: "#f8f8ff",
    minHeight: "100vh",
  },
  title: {
    fontSize: "26px",
    fontWeight: "700",
    color: "#6A0DAD",
    marginBottom: "15px",
  },
  text: {
    fontSize: "16px",
    color: "#444",
    marginBottom: "25px",
  },
  card: {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    marginBottom: "20px",
  },
  cardTitle: {
    fontSize: "18px",
    fontWeight: "600",
    color: "#6A0DAD",
    marginBottom: "10px",
  },
  cardText: {
    color: "#555",
    marginBottom: "15px",
  },
  btn: {
    backgroundColor: "#6A0DAD",
    color: "#fff",
    border: "none",
    padding: "10px 16px",
    borderRadius: "8px",
    cursor: "pointer",
  },
};

export default Settings;
