import React from "react";

const Profile = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Admin Profile 👤</h1>
      <p style={styles.text}>View and update your profile information here.</p>

      <div style={styles.card}>
        <h3 style={styles.sectionTitle}>Personal Information</h3>
        <div style={styles.infoGroup}>
          <label style={styles.label}>Name:</label>
          <input style={styles.input} value="Ehtisham Admin" readOnly />
        </div>

        <div style={styles.infoGroup}>
          <label style={styles.label}>Email:</label>
          <input style={styles.input} value="admin@switchup.com" readOnly />
        </div>

        <div style={styles.infoGroup}>
          <label style={styles.label}>Role:</label>
          <input style={styles.input} value="Administrator" readOnly />
        </div>

        <button style={styles.editBtn}>Edit Profile</button>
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
    borderRadius: "12px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    padding: "25px",
    maxWidth: "500px",
  },
  sectionTitle: {
    fontSize: "18px",
    fontWeight: "600",
    color: "#6A0DAD",
    marginBottom: "15px",
  },
  infoGroup: {
    marginBottom: "15px",
  },
  label: {
    display: "block",
    fontSize: "14px",
    color: "#555",
    marginBottom: "5px",
  },
  input: {
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "14px",
    backgroundColor: "#f9f9f9",
  },
  editBtn: {
    backgroundColor: "#6A0DAD",
    color: "#fff",
    border: "none",
    padding: "10px 16px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
  },
};

export default Profile;
