export default function Navbar() {
  return (
    <nav style={{
      padding: 20,
      background: "#0f172a",
      display: "flex",
      justifyContent: "space-between",
      position: "sticky",
      top: 0
    }}>
      <h2>Ravishka Computer Shop</h2>

      <div style={{display:"flex", gap:20}}>
        <a href="#home">Home</a>
        <a href="#products">Products</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
}
