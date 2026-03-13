// @ts-ignore
import { useParams, Link } from "react-router-dom";
import React from "react";

export default function CertificatePage() {
  const { id } = useParams<{ id: string }>();

  if (!id) {
    return (
      <div style={styles.container}>
        <p style={styles.error}>No certificate ID provided.</p>
        <Link to="/" style={styles.link}>
          ← Back to home
        </Link>
      </div>
    );
  }

  const imageUrl = `/certificates/${id}.jpg`;

  return (
    <div style={styles.container}>
      <Link to="/" style={styles.link}>
        ← Back to home
      </Link>
      <img
        src={imageUrl}
        alt={`Certificate ${id}`}
        style={styles.image}
        onError={e => {
          (e.currentTarget as HTMLImageElement).style.display = "none";
          const msg = document.getElementById("cert-error");
          if (msg) msg.style.display = "block";
        }}
      />
      <p id="cert-error" style={{ ...styles.error, display: "none" }}>
        Certificate <strong>{id}</strong> not found.
      </p>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px 20px",
    gap: "24px"
  },
  image: {
    maxWidth: "100%",
    width: "700px",
    borderRadius: "12px",
    boxShadow: "0 0 40px rgba(229, 83, 255, 0.25)"
  },
  link: {
    color: "#a98fff",
    textDecoration: "none",
    fontSize: "0.95rem",
    alignSelf: "flex-start",
    marginLeft: "calc(50% - 350px)"
  },
  error: {
    color: "#f62681",
    fontSize: "1rem"
  }
};
