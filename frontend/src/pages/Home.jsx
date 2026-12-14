export default function Home() {
  return (
    <section
      id="home"
      className="home-section"
      style={{
        backgroundImage: `
          linear-gradient(rgba(0, 0, 0, 0.55), rgba(0, 0, 0, 0.55)),
          url("https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1920")
        `,
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "white",
      }}
    >
      <p style={{ color: "#f5d6b8", letterSpacing: "4px" }}>
        WELCOME TO LUX CAFE
      </p>

      <h1 style={{ color: "white", fontSize: "52px" }}>
        Every Cup Tells a Story.
      </h1>

      <p style={{ color: "#f5f0eb", fontSize: "18px" }}>
        Fresh Coffee. Delicious Food. Cozy Moments.
      </p>

      <a href="#menu">Explore Our Menu</a>
    </section>
  );
}