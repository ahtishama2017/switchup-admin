import React, { useState } from "react";

const UserMessages = () => {
  const [messages] = useState([
    { id: 1, name: "Ali Khan", email: "ali@gmail.com", message: "Mujhe product details chahiye." },
    { id: 2, name: "Sara Ahmed", email: "sara@gmail.com", message: "Account access issue hai." },
    { id: 3, name: "Bilal", email: "bilal@gmail.com", message: "Can I get refund?" },
  ]);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>User Messages 📩</h1>
      <p style={styles.text}>Here are the latest support messages from users.</p>

      <div style={styles.messageList}>
        {messages.map((msg) => (
          <div key={msg.id} style={styles.messageCard}>
            <h3 style={styles.userName}>{msg.name}</h3>
            <p style={styles.email}>{msg.email}</p>
            <p style={styles.message}>{msg.message}</p>
            <button style={styles.replyBtn}>Reply</button>
          </div>
        ))}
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
  messageList: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  messageCard: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    padding: "20px",
  },
  userName: {
    fontSize: "18px",
    color: "#6A0DAD",
    fontWeight: "600",
  },
  email: {
    color: "#777",
    fontSize: "14px",
    marginBottom: "10px",
  },
  message: {
    fontSize: "15px",
    color: "#333",
    marginBottom: "12px",
  },
  replyBtn: {
    backgroundColor: "#6A0DAD",
    color: "#fff",
    border: "none",
    padding: "8px 16px",
    borderRadius: "8px",
    cursor: "pointer",
  },
};

export default UserMessages;
