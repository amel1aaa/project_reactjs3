import React from "react";

export default function Product() {
    return (
        <>
            <section className="py-5 text-center container">
                <div className="row py-lg-5">
                    <div className="col-lg-6 col-md-8 mx-auto">
                        <h1
                            className="fw-light"
                            style={{
                                fontFamily: "sans-serif",
                                fontSize: "2.5rem",
                                fontWeight: "bold",
                                color: "#1b4332",
                                textShadow: "1px 1px 4px rgba(0,0,0,0.2)",
                                letterSpacing: "1px",
                                marginBottom: "5px",
                            }}
                        >
                            Book Recommended
                        </h1>
                        <p
                            className="lead text-body-secondary"
                            style={{ fontSize: "18px", lineHeight: "1.6" }}
                        >
                            Temukan deretan buku best seller yang sudah menginspirasi jutaan orang di seluruh dunia ✨.
                        </p>
                    </div>
                </div>

            </section>

            <div className="album py-5 bg-body-tertiary">
                <div className="container">
                    <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">

                        <div className="col">
                            <div className="card shadow-sm">
                                <img
                                    src="https://i.pinimg.com/1200x/be/2e/d0/be2ed0566916c6bffa035f29e245f7d6.jpg"
                                    className="card-img-top"
                                    alt="Maliboro at Midnight"
                                    width="100%"
                                    height="350"
                                    style={{ objectFit: "cover" }}
                                />
                                <div className="card-body">
                                    <h5>Malioboro at Midnight by Skyspiher</h5>
                                    <p className="card-text">
                                        Cerita berkisar pada Serana Nighita (Sera), yang menjalani hubungan jarak jauh dengan kekasihnya, Jan Ichard, seorang penyanyi terkenal.
                                        Karena kesibukan dan popularitas sang kekasih yang membuatnya jauh secara fisik dan emosional,
                                        Sera sering merasa kesepian dan tersakiti.
                                    </p>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div className="btn-group">
                                            <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                                            <button type="button" className="btn btn-sm btn-outline-secondary">Buy</button>
                                        </div>
                                        <small className="text-body-secondary">9 mins</small>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col">
                            <div className="card shadow-sm">
                                <img
                                    src="https://i.pinimg.com/736x/a3/4f/15/a34f15e828f17c49e98e224636f5ca84.jpg"
                                    className="card-img-top"
                                    alt="Hujan"
                                    width="100%"
                                    height="350"
                                    style={{ objectFit: "cover" }}
                                />
                                <div className="card-body">
                                    <h5>Hujan By Tere Liye</h5>
                                    <p className="card-text">
                                        persahabatan yang berujung cinta antara tokoh Lail dan Esok.
                                        Latar waktunya adalah tahun 2042 hingga 2050.
                                    </p>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div className="btn-group">
                                            <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                                            <button type="button" className="btn btn-sm btn-outline-secondary">Edit</button>
                                        </div>
                                        <small className="text-body-secondary">12 mins</small>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col">
                            <div className="card shadow-sm">
                                <img
                                    src="https://i.pinimg.com/736x/df/ac/94/dfac948a46806731bbaa3e05421425f5.jpg"
                                    className="card-img-top"
                                    alt="Bumi"
                                    width="100%"
                                    height="350"
                                    style={{ objectFit: "cover" }}
                                />
                                <div className="card-body">
                                    <h5>Bumi by Tere Liye</h5>
                                    <p className="card-text">
                                        Mengisahkan seorang remaja perempuan bernama Raib. Dikisahkan bahwa Raib bisa bertemu sosok kurus tinggi bernama Tamus.
                                        Makhluk kurus dan tinggi itu muncul di dalam cermin kamar Raib. Berbagai keanehan dialami Raib hingga akhirnya dia menyadari bahwa dirinya memiliki kemampuan istimewa.
                                    </p>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div className="btn-group">
                                            <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                                            <button type="button" className="btn btn-sm btn-outline-secondary">Edit</button>
                                        </div>
                                        <small className="text-body-secondary">12 mins</small>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col">
                            <div className="card shadow-sm">
                                <img
                                    src="https://i.pinimg.com/1200x/66/58/1f/66581f12be204dd429c05b6e9cb4e0fb.jpg"
                                    className="card-img-top"
                                    alt="Dompet Ayah sepatu Ibu"
                                    width="100%"
                                    height="350"
                                    style={{ objectFit: "cover" }}
                                />
                                <div className="card-body">
                                    <h5>Dompet Ayah sepatu Ibu by JS. Khairen</h5>
                                    <p className="card-text">
                                        Ada deras keringat ayah dan banjir tangis ibu dalam langkah kakimu hari ini.
                                        Dunia jahat dan kau kalah? Lihat telapak tanganmu. Ayah selalu menempa tangan itu agar tak menyerah. Ibu tak henti memapah tangan itu untu kberdoa. Bangkitlah untuk melangkah.
                                    </p>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div className="btn-group">
                                            <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                                            <button type="button" className="btn btn-sm btn-outline-secondary">Edit</button>
                                        </div>
                                        <small className="text-body-secondary">12 mins</small>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col">
                            <div className="card shadow-sm">
                                <img
                                    src="https://i.pinimg.com/1200x/78/64/95/786495b6bbe6a0f169dd65b258e18646.jpg"
                                    className="card-img-top"
                                    alt="Luka Cita"
                                    width="100%"
                                    height="350"
                                    style={{ objectFit: "cover" }}
                                />
                                <div className="card-body">
                                    <h5>Luka Cita by Valerie Patkar</h5>
                                    <p className="card-text">
                                        This is another card with a bit more content to show variation
                                        in card size and text length.
                                    </p>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div className="btn-group">
                                            <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                                            <button type="button" className="btn btn-sm btn-outline-secondary">Edit</button>
                                        </div>
                                        <small className="text-body-secondary">7 mins</small>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col">
                            <div className="card shadow-sm">
                                <img
                                    src="https://i.pinimg.com/736x/c9/a7/69/c9a76992cae41e65fc6ebc4493d22a04.jpg"
                                    className="card-img-top"
                                    alt="Polaris Musim Dingin"
                                    width="100%"
                                    height="350"
                                    style={{ objectFit: "cover" }}
                                />
                                <div className="card-body">
                                    <h5>Polaris Musim Dingin by Alicia Lidwina</h5>
                                    <p className="card-text">
                                        This is another card with a bit more content to show variation
                                        in card size and text length.
                                    </p>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div className="btn-group">
                                            <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                                            <button type="button" className="btn btn-sm btn-outline-secondary">Edit</button>
                                        </div>
                                        <small className="text-body-secondary">9 mins</small>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col">
                            <div className="card shadow-sm">
                                <img
                                    src="https://i.pinimg.com/736x/ba/bd/8c/babd8c2dde21ac22bd99199b42f90886.jpg"
                                    className="card-img-top"
                                    alt="Jakarta Sebelum Pagi"
                                    width="100%"
                                    height="350"
                                    style={{ objectFit: "cover" }}
                                />
                                <div className="card-body">
                                    <h5>Jakarta Sebelum Pagi by Ziggy zezsyazeoviennazazabrizkie</h5>
                                    <p className="card-text">
                                        This is another card with a bit more content to show variation
                                        in card size and text length.
                                    </p>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div className="btn-group">
                                            <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                                            <button type="button" className="btn btn-sm btn-outline-secondary">Edit</button>
                                        </div>
                                        <small className="text-body-secondary">10 mins</small>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </>
    )
}