import Navbar from "./components/Navbar";

function App() {
  return (
    <div style={{ background: "#000000", minHeight: "100vh", color: "white" }}>

      <Navbar />

      <section id="home" style={{height:"100vh", padding:40}}>
        <h1>Home</h1>
      </section>

      <section id="products" style={{height:"100vh", padding:40}}>
        <h1>Products</h1>
      </section>

      <section id="contact" style={{height:"100vh", padding:40}}>
        <h1>Contact</h1>
      </section>

    </div>
  );
}

export default App;
