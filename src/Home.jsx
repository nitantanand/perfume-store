import React from "react";
import { useCart } from "./useCart";
import { useNavigate } from "react-router-dom";

const productsData = [
  {
    id: 1,
    name: "Midnight Oud",
    price: 2499,
    image: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 2,
    name: "Ocean Breeze",
    price: 1799,
    image: "https://images.unsplash.com/photo-1615634260167-c8cdede054de"
  },
  {
    id: 3,
    name: "Royal Amber",
    price: 2999,
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f"
  }
];

export default function Home() {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handleAddToCart = (product) => {
    addToCart(product);
    navigate('/cart');
  };

  return (
    <div style={{
      padding: "20px",
      background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
      minHeight: "100vh",
      color: "white",
      width: "100%",
      boxSizing: "border-box"
    }}>
      <h1 style={{
        textAlign: "center",
        fontSize: "clamp(2rem, 5vw, 3rem)",
        marginBottom: "30px",
        fontWeight: "bold",
        textShadow: "0 2px 4px rgba(0,0,0,0.5)"
      }}>
        Luxury Perfume Store
      </h1>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "20px",
        maxWidth: "1200px",
        margin: "0 auto"
      }}>
        {productsData.map((product) => (
          <div
            key={product.id}
            style={{
              background: "rgba(255,255,255,0.1)",
              borderRadius: "20px",
              overflow: "hidden",
              boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255,255,255,0.2)"
            }}
          >
            <img
              src={product.image}
              alt={product.name}
              style={{
                width: "100%",
                height: "250px",
                objectFit: "cover",
                transition: "transform 0.3s ease"
              }}
              onMouseEnter={(e) => e.target.style.transform = "scale(1.1)"}
              onMouseLeave={(e) => e.target.style.transform = "scale(1)"}
            />
            <div style={{ padding: "20px" }}>
              <h2 style={{
                fontSize: "1.5rem",
                marginBottom: "10px",
                fontWeight: "600"
              }}>{product.name}</h2>
              <p style={{
                fontSize: "1.2rem",
                color: "#22c55e",
                fontWeight: "bold",
                marginBottom: "15px"
              }}>₹{product.price}</p>
              <button
                onClick={() => handleAddToCart(product)}
                style={{
                  width: "100%",
                  padding: "12px",
                  border: "none",
                  borderRadius: "10px",
                  background: "linear-gradient(45deg, #22c55e, #16a34a)",
                  color: "white",
                  cursor: "pointer",
                  fontSize: "1rem",
                  fontWeight: "600",
                  transition: "all 0.3s ease",
                  boxShadow: "0 4px 15px rgba(34, 197, 94, 0.3)"
                }}
                onMouseEnter={(e) => e.target.style.transform = "scale(1.05)"}
                onMouseLeave={(e) => e.target.style.transform = "scale(1)"}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}