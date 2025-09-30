function Team() {
  return (
    <section
      id="team"
      className="py-5"
      style={{
        marginTop: "80px", // jarak dari header
        marginBottom: "60px", // jarak ke footer
        background: "linear-gradient(135deg, #f8f9fa, #e9ecef)", // background halus
      }}
    >
      <div className="container">
        <h2
          className="text-center mb-5"
          style={{
            fontWeight: "bold",
            color: "#343a40",
            letterSpacing: "1px",
          }}
        >
          Our Team
        </h2>
        <div className="row">
          {[
            {
              name: "Park Bo Young",
              role: "Frontend Developer",
              img: "https://i.pinimg.com/736x/eb/d3/c9/ebd3c9b9eef905393adcdc491444c162.jpg",
            },
            {
              name: "Kim So Hyun",
              role: "Backend Developer",
              img: "https://i.pinimg.com/736x/8c/dd/70/8cdd7027958f1c2a50d9bb7e93f2bfd5.jpg",
            },
            {
              name: "Jisoo",
              role: "UI/UX Designer",
              img: "https://i.pinimg.com/736x/d4/fe/40/d4fe40c97fe998f137a8fd9f40bf2229.jpg",
            },
          ].map((member, index) => (
            <div className="col-md-4 text-center mb-4" key={index}>
              <div
                style={{
                  padding: "20px",
                  borderRadius: "12px",
                  backgroundColor: "#fff",
                  boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = "translateY(-8px)";
                  e.currentTarget.style.boxShadow =
                    "0 8px 20px rgba(0,0,0,0.15)";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 4px 10px rgba(0,0,0,0.1)";
                }}
              >
                <img
                  src={member.img}
                  style={{
                    width: "150px",
                    height: "150px",
                    objectFit: "cover",
                    borderRadius: "50%",
                    border: "4px solid #dee2e6",
                  }}
                  alt={member.name}
                  className="mb-3"
                />
                <h5 style={{ fontWeight: "600", marginBottom: "5px" }}>
                  {member.name}
                </h5>
                <p style={{ color: "#6c757d", marginBottom: "0" }}>
                  {member.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Team;