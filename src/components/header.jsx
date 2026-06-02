import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

export default function Header() {
    const { cart } = useContext(CartContext);
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <header style={{ display: "flex", justifyContent: "space-between", padding: "1rem 2rem", background: "#222", color: "#fff" }}>
            <h2><Link to="/" style={{ color: "#fff", textDecoration: "none" }}>ProductDash</Link></h2>
            <nav style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
                <Link to="/" style={{ color: "#fff", textDecoration: "none" }}>Products</Link>
                <Link to="/cart" style={{ color: "#fff", textDecoration: "none", fontWeight: "bold" }}>
                    Cart 🛒 ({totalItems})
                </Link>
            </nav>
        </header>
    );
}