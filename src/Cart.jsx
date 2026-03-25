import React from "react";
import { useCart } from "./useCart";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const { cart, removeFromCart, getTotal } = useCart();
  const navigate = useNavigate();

  return (
    <div style={{
      padding: "20px",
      background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
      minHeight: "100vh",
      color: "white",
      width: "100%",
      boxSizing: "border-box"
    }}>
      <div style={{
        maxWidth: "800px",
        margin: "0 auto"
      }}>
        <button
          onClick={() => navigate('/')}
          style={{
            marginBottom: "30px",
            padding: "10px 20px",
            border: "none",
            borderRadius: "10px",
            background: "linear-gradient(45deg, #3b82f6, #1d4ed8)",
            color: "white",
            cursor: "pointer",
            fontSize: "1rem",
            fontWeight: "600",
            boxShadow: "0 4px 15px rgba(59, 130, 246, 0.3)",
            transition: "transform 0.2s ease"
          }}
          onMouseEnter={(e) => e.target.style.transform = "scale(1.05)"}
          onMouseLeave={(e) => e.target.style.transform = "scale(1)"}
        >
          ← Back to Store
        </button>

        <h1 style={{
          textAlign: "center",
          fontSize: "clamp(2rem, 5vw, 3rem)",
          marginBottom: "30px",
          fontWeight: "bold",
          textShadow: "0 2px 4px rgba(0,0,0,0.5)"
        }}>
          Your Cart
        </h1>

        {cart.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "50px",
              background: "rgba(255,255,255,0.1)",
              borderRadius: "20px",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255,255,255,0.2)"
            }}
          >
            <h2 style={{ fontSize: "2rem", marginBottom: "20px" }}>Your cart is empty</h2>
            <p style={{ fontSize: "1.2rem", opacity: 0.8 }}>Add some luxurious perfumes to get started!</p>
          </div>
        ) : (
          <div>
            {cart.map((item, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  alignItems: "center",
                  background: "rgba(255,255,255,0.1)",
                  borderRadius: "15px",
                  padding: "20px",
                  marginBottom: "15px",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
                  transition: "transform 0.2s ease"
                }}
                onMouseEnter={(e) => e.target.style.transform = "translateY(-2px)"}
                onMouseLeave={(e) => e.target.style.transform = "translateY(0)"}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  style={{
                    width: "80px",
                    height: "80px",
                    objectFit: "cover",
                    borderRadius: "10px",
                    marginRight: "20px"
                  }}
                />
                <div style={{ flex: 1 }}>
                  <h3 style={{
                    fontSize: "1.3rem",
                    marginBottom: "5px",
                    fontWeight: "600"
                  }}>{item.name}</h3>
                  <p style={{
                    fontSize: "1.1rem",
                    color: "#22c55e",
                    fontWeight: "bold"
                  }}>₹{item.price}</p>
                </div>
                <button
                  onClick={() => removeFromCart(index)}
                  style={{
                    padding: "8px 12px",
                    border: "none",
                    borderRadius: "8px",
                    background: "#ef4444",
                    color: "white",
                    cursor: "pointer",
                    fontSize: "0.9rem",
                    fontWeight: "600",
                    transition: "transform 0.2s ease"
                  }}
                  onMouseEnter={(e) => e.target.style.transform = "scale(1.1)"}
                  onMouseLeave={(e) => e.target.style.transform = "scale(1)"}
                >
                  Remove
                </button>
              </div>
            ))}

            <div
              style={{
                background: "rgba(255,255,255,0.1)",
                borderRadius: "15px",
                padding: "20px",
                marginTop: "30px",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255,255,255,0.2)",
                boxShadow: "0 4px 15px rgba(0,0,0,0.2)"
              }}
            >
              <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontSize: "1.5rem",
                fontWeight: "bold"
              }}>
                <span>Total:</span>
                <span style={{ color: "#22c55e" }}>₹{getTotal()}</span>
              </div>
              <button
                style={{
                  width: "100%",
                  padding: "15px",
                  marginTop: "20px",
                  border: "none",
                  borderRadius: "10px",
                  background: "linear-gradient(45deg, #22c55e, #16a34a)",
                  color: "white",
                  cursor: "pointer",
                  fontSize: "1.2rem",
                  fontWeight: "600",
                  boxShadow: "0 4px 15px rgba(34, 197, 94, 0.3)",
                  transition: "transform 0.2s ease"
                }}
                onMouseEnter={(e) => e.target.style.transform = "scale(1.05)"}
                onMouseLeave={(e) => e.target.style.transform = "scale(1)"}
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}