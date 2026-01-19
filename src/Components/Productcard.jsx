import React from "react";

export default function Card({ product, onEdit, onDelete }) {
  return (
    <div className="card">
      <h4>{product.name}</h4>
      <p>{product.phone}</p>
      {product.image && (
        <img
          src={product.image}
          alt={product.name}
          style={{ width: "100%", borderRadius: "5px" }}
        />
      )}
      <div style={{ marginTop: "10px" }}>
        <button className="edit" onClick={onEdit}>Edit</button>
        <button className="delete" onClick={onDelete}>Delete</button>
      </div>
    </div>
  );
}

