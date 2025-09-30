import React from "react";

function Contact() {
  return (
    <section
      id="contact"
      className="py-5 bg-light"
      style={{
        marginTop: "80px",      // jarak dari header
        marginBottom: "60px",   // jarak sebelum footer
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "80vh"       // biar formnya tetap proporsional di layar
      }}
    >
      <div className="container" style={{ maxWidth: "700px" }}>
        <h2 className="text-center mb-4">Contact Us</h2>
        <form>
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter your name"
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Message</label>
            <textarea
              className="form-control"
              rows="3"
              placeholder="Write your message"
            ></textarea>
          </div>
          <button type="submit" className="btn btn-primary w-100">
            Send
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;