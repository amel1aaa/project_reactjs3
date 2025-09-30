function Home() {
  return (
    <section
      id="home"
      className="py-5 text-center bg-light"
      style={{ 
        marginTop: "80px",     // kasih jarak dari header
        display: "flex", 
        flexDirection: "column", 
        alignItems: "center", 
        justifyContent: "center", 
        minHeight: "80vh"      // biar konten ketengah layar
      }}
    >
      <div className="container" style={{ maxWidth: "900px" }}>
        <h1 className="display-4" style={{ marginBottom: "20px" }}>
          PerpustakaanKu: Buka Buku, Buka Dunia
        </h1>
        <p className="lead" style={{ marginBottom: "30px" }}>
          Temukan dunia pengetahuan dengan cara yang menyenangkan!
        </p>
        <img
          src="https://i.pinimg.com/1200x/08/42/16/0842164dd2d3c24fcde078cddfec2bd4.jpg"
          width="800"
          height="400"
          alt="Home"
          className="img-fluid rounded shadow"
          style={{ maxWidth: "100%", height: "auto" }}
        />
      </div>
    </section>
  );
}

export default Home;