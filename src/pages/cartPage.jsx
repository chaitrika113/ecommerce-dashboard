import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function CartPage() {
    const { cart, updateQuantity, removeFromCart } = useContext(CartContext);

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    if (cart.length === 0) {
        return <h2 style={{ textAlign: "center", marginTop: "4rem", color: "#555" }}>Your application cart is empty.</h2>;
    }

    return (
        <div style={{ padding: "2rem", display: "flex", gap: "2.5rem", flexWrap: "wrap" }}>
            <div style={{ flex: "2", minWidth: "320px" }}>
                <h3>Your Cart Items ({totalItems})</h3>
                {cart.map((item) => (
                    <div key={item.id} style={{ display: "flex", gap: "1.5rem", alignItems: "center", borderBottom: "1px solid #eee", padding: "1rem 0" }}>
                        <img src={item.thumbnail} alt={item.title} style={{ width: "65px", height: "65px", objectFit: "contain" }} />
                        <div style={{ flex: "1" }}>
                            <h4 style={{ margin: "0 0 0.3rem 0" }}>{item.title}</h4>
                            <p style={{ margin: 0, color: "#666" }}>Price: ${item.price}</p>
                            <p style={{ margin: "0.2rem 0 0 0", fontWeight: "bold" }}>Subtotal: ${(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                        <div style={{ display: "flex", alignItems: "center" }}>
                            <button onClick={() => updateQuantity(item.id, -1)} style={{ padding: "0.2rem 0.5rem" }}>-</button>
                            <span style={{ margin: "0 0.8rem", fontWeight: "bold" }}>{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, 1)} style={{ padding: "0.2rem 0.5rem" }}>+</button>
                        </div>
                        <button onClick={() => removeFromCart(item.id)} style={{ color: "red", background: "none", border: "none", cursor: "pointer", fontWeight: "bold", marginLeft: "1rem" }}>
                            Remove
                        </button>
                    </div>
                ))}
            </div>

            <div style={{ flex: "1", minWidth: "260px", border: "1px solid #ccc", padding: "1.5rem", borderRadius: "8px", height: "fit-content", background: "#fdfdfd" }}>
                <h3>Order Summary</h3>
                <p style={{ display: "flex", justifyContent: "space-between" }}><span>Total Items:</span> <span>{totalItems}</span></p>
                <hr style={{ border: "0", borderTop: "1px solid #eee", margin: "1rem 0" }} />
                <h3 style={{ display: "flex", justifyContent: "space-between" }}><span>Total Price:</span> <span>${totalAmount.toFixed(2)}</span></h3>
                <button style={{ width: "100%", padding: "0.8rem", background: "green", color: "white", border: "none", borderRadius: "4px", marginTop: "1rem", fontWeight: "bold" }}>
                    Proceed to Checkout
                </button>
            </div>
        </div>
    );
}