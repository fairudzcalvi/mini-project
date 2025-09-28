function MovieCard({ id, title, year, rating, onRemove, accent, cardBg }) {
  return (
    <div style={{background: cardBg,borderRadius: 14,padding: 20,display: "flex",flexDirection: "column",border: `2px solid ${accent}`,gap: 12,boxShadow: `0 6px 18px rgba(124, 58, 237, 0.15)`,
      transition: "transform 0.15s",}}>
      <div>
        <h2 style={{ margin: 0, color: accent, fontWeight: 700 }}>{title}</h2>
        <p style={{ margin: "4px 0", color: "#C4B5FD" }}>Year: <span style={{ color: "#fff" }}>{year}</span></p>
        <p style={{ margin: "2px 0", color: "#C4B5FD" }}>Rating: <span style={{ color: "#fff" }}>{rating}</span></p>
      </div>
      <button onClick={() => onRemove(id)} style={{ alignSelf: "flex-end", background: accent, color: "#fff", border: "none", borderRadius: 6, padding: "6px 18px",fontWeight: 600,cursor: "pointer", transition: "transform 0.1s",
      }}
      onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
      onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
      >
        Remove
      </button>
    </div>
  );
}

export default MovieCard;
