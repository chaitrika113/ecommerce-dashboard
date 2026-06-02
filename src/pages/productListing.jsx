import { useState, useMemo, useContext } from "react";
import { useProducts, useDebounce } from "../hooks/userData";
import { CartContext } from "../context/CartContext";

export default function ProductListing() {
    const { products, categories, loading, error } = useProducts();
    const { addToCart } = useContext(CartContext);

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [sort, setSort] = useState("");

    // Step A: Debounce search input by 300ms (Mandatory Requirement)
    const debouncedSearch = useDebounce(search, 300);

    // Step B: Combined processing for search matches, active categories, and sorting metrics
    const filteredProducts = useMemo(() => {
        let result = [...products];

        // 1. Text Search Input
        if (debouncedSearch) {
            result = result.filter((p) => p.title.toLowerCase().includes(debouncedSearch.toLowerCase()));
        }
        // 2. Category selection
        if (category !== "All") {
            result = result.filter((p) => p.category === category);
        }
        // 3. Sorting Execution
        if (sort === "low-high") result.sort((a, b) => a.price - b.price);
        if (sort === "high-low") result.sort((a, b) => b.price - a.price);
        if (sort === "rating") result.sort((a, b) => b.rating - a.rating);

        return result;
    }, [products, debouncedSearch, category, sort]);

    if (loading) return <h2 style={{ textAlign: "center", marginTop: "3rem" }}>Loading Products Dashboard...</h2>;
    if (error) return <h2 style={{ textAlign: "center", color: "red", marginTop: "3rem" }}>Error: {error}</h2>;

    return (
        <div style={{ padding: "2rem" }}>
            {/* Search and Filters Toolbar Component Row */}
            <div style={{ display: "flex", gap: "1rem", marginBottom: "2rem", flexWrap: "wrap" }}>
                <input
                    type="text"
                    placeholder="Search product title..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={{ padding: "0.6rem", width: "260px", borderRadius: "4px", border: "1px solid #ccc" }}
                />

                <select value={category} onChange={(e) => setCategory(e.target.value)} style={{ padding: "0.6rem", borderRadius: "4px", textTransform: "capitalize" }}>
                    {categories.map((cat) => (<option key={cat} value={cat}>{cat}</option>))}
                </select>

                <select value={sort} onChange={(e) => setSort(e.target.value)} style={{ padding: "0.6rem", borderRadius: "4px" }}>
                    <option value="">Sort By</option>
                    <option value="low-high">Price: Low to High</option>
                    <option value="high-low">Price: High to Low</option>
                    <option value="rating">Rating: High to Low</option>
                </select>
            </div>

            {/* Responsive Presentation Grid Grid System */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "2rem" }}>
                {filteredProducts.map((product) => (
                    <div key={product.id} style={{ border: "1px solid #ddd", borderRadius: "8px", padding: "1rem", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#fff", boxShadow: "0 2px 5px rgba(0,0,0,0.05)" }}>
                        <img src={product.thumbnail} alt={product.title} style={{ width: "100%", height: "160px", objectFit: "contain" }} />
                        <div>
                            <h3 style={{ fontSize: "1rem", margin: "0.5rem 0", height: "40px", overflow: "hidden" }}>{product.title}</h3>
                            <p style={{ color: "#777", textTransform: "capitalize", fontSize: "0.85rem", marginBottom: "0.5rem" }}>{product.category}</p>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", margin: "0.5rem 0" }}>
                                <span style={{ fontWeight: "bold", fontSize: "1.1rem" }}>${product.price}</span>
                                <span style={{ fontSize: "0.9rem" }}>⭐ {product.rating}</span>
                            </div>
                            <p style={{ color: product.stock > 0 ? "green" : "red", fontWeight: "bold", fontSize: "0.9rem" }}>
                                {product.stock > 0 ? "● In Stock" : "○ Out of Stock"}
                            </p>
                        </div>
                        <button
                            onClick={() => { addToCart(product); alert(`${product.title} added to cart!`); }}
                            disabled={product.stock <= 0}
                            style={{ width: "100%", padding: "0.6rem", background: product.stock > 0 ? "#007bff" : "#ccc", color: "#fff", border: "none", borderRadius: "4px", cursor: product.stock > 0 ? "pointer" : "not-allowed", marginTop: "1rem", fontWeight: "bold" }}
                        >
                            Add to Cart
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}