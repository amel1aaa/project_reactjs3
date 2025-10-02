const dataBook = [
    {
        id: 1,
        title:"Laskar Pelangi",
        author: "Andrea Hirata",
        year: 2008,
        description: "Klise-klise itu ternyata benar adanya, yaitu bahwa pelajaran hidup bisa diperoleh di mana saja dan dari siapa saja.Juga bahwa keterbatasan bukanlah penghalang bagi cita-cita, karena masa depan selalu tak dapat diramalkan.",
        image: "https://i.pinimg.com/736x/e3/3c/dd/e33cdd4208b38d8d7f537b79e1a5ec5d.jpg"
    },
    {
        id: 2,
        title:"Cantik Itu Luka",
        author: "Eka Kurniawan",
        year: 2002,
        description: "Kisahnya berpusat pada tokoh Dewi Ayu, seorang perempuan cantik keturunan Belanda–Indonesia yang dipaksa menjadi pelacur pada masa penjajahan Jepang. Dari sana, cerita berkembang tentang kehidupannya, empat anak perempuannya, serta tragedi yang menimpa keluarga mereka, yang penuh dengan cinta, dendam, kekerasan, dan kutukan.",
        image: "https://i.pinimg.com/736x/b4/39/48/b439481027ddae82a1839bda635320b2.jpg"
    },
    {
        id: 3,
        title:"Sisi Tergelap Surga",
        author: "Brian Khrisna",
        year: 2023,
        description: "Kehidupan mereka dikisahkan sebagai perjuangan harian yang sering kali penuh luka dan kehilangan impian, ketika harapan digerus oleh kerasnya realitas ibu kota. Novel ini juga menyoroti bagaimana struktur sosial, ketidakadilan, dan kelembaman kepedulian memaksa manusia untuk berada dalam posisi sulit, terkadang melawan sendiri nasibnya.",
        image: "https://i.pinimg.com/736x/59/99/69/599969d075895875c16576361a30f16b.jpg"
    },
    {
        id: 4,
        title:"Seribu Wajah Ayah",
        author: "Nurun Ala",
        year: 2020,
        description: "Novel ini menggambarkan kisah seorang anak yang, setelah ayahnya meninggal, kembali ke kampung dan menemukan sebuah album foto yang memuat sepuluh foto kenangan bersama sang ayah.  Malui setiap foto, dia membongkar potongan-potongan masa lalu mulai dari kelahirannya, kehidupan tanpa ibu, masa sekolah, hingga konflik dan kesibukan kuliah yang menyebabkan hubungan mereka renggang. ",
        image: "https://i.pinimg.com/736x/0d/49/17/0d4917f9bb62d68ec0f09343116cad81.jpg"
    },
    {
        id: 5,
        title:"Tentang Kamu",
        author: "Tere Liye",
        year: 2016,
        description: "Di balik setiap nama, selalu ada cerita yang tak terduga. Begitu pula dengan sosok Sri Ningsih, seorang perempuan tua yang wafat di sebuah panti jompo sederhana di Jakarta. Sepintas, kehidupannya tampak biasa saja. Namun, ketika sebuah firma hukum ternama menugaskan Zaman Zulkarnaen, pengacara muda yang ambisius, untuk menelusuri identitas dan ahli warisnya, perlahan terkuak kisah panjang penuh perjuangan.",
        image: "https://i.pinimg.com/736x/1e/a8/af/1ea8af0e9312ab23b45eac2e47163db8.jpg"
    },
    {
        id: 6,
        title:"Melangkah",
        author: "JS.Khairen",
        year: 2020,
        description: "Kisah perjalanan, persahabatan, dan pencarian jati diri. Ceritanya berpusat pada sekelompok anak muda yang memutuskan untuk melakukan perjalanan ke berbagai daerah di Indonesia. Dalam setiap langkahnya, mereka bukan hanya menemukan keindahan alam dan budaya Nusantara, tetapi juga belajar tentang arti kehidupan, tanggung jawab, dan pentingnya berkontribusi bagi masyarakat. ",
        image: "https://i.pinimg.com/736x/1e/a8/af/1ea8af0e9312ab23b45eac2e47163db8.jpg"
    },
    {
        id: 7,
        title:"Bungkam Suara",
        author: "JS.Khairen",
        year: 2023,
        description: "Negara Kesatuan Adat Lemunesia (NKAL) adalah sebuah negara fiksi yang tidak tercantum di peta dunia, dianggap terpisah dari “Dunia Luar.” NKAL awalnya terdiri dari kerajaan-kerajaan kecil yang kemudian bersatu menjadi satu kesatuan. Meski unggul dalam beberapa aspek (termasuk teknologi tertentu), NKAL tetap tertinggal dalam banyak hal.",
        image: "https://i.pinimg.com/1200x/3f/6a/55/3f6a55aa055718de9ffb592ff096cbdc.jpg"
    },
    {
        id: 8,
        title:"Dia Angkasa",
        author: "Nurwina Sari",
        year: 2021,
        description: "Novel ini berlatar kehidupan remaja di SMA, di lingkungan yang keras dengan budaya geng sekolah. Tokoh utama laki-laki, Angkasa Naufal Merapi, dikenal sebagai siswa berandalan nomor satu di SMA Andromeda dan ketua geng besar bernama SATROVA. ",
        image: "https://i.pinimg.com/736x/50/9a/19/509a192e09c26a573cf23349e7d62ad1.jpg"
    },
    {
        id: 9,
        title:"The Alpha Girls Guide",
        author: "Henry Manampiring",
        year: 2020,
        description: "Buku ini ditujukan khusus untuk perempuan muda, terutama remaja dan mahasiswa, agar memiliki mentalitas Alpha—yaitu percaya diri, mandiri, berani mengambil keputusan, serta tidak mudah terjebak dalam tekanan sosial maupun standar orang lain. ",
        image: "https://i.pinimg.com/1200x/f1/3a/5c/f13a5c922de6c290b6c0e78fb75152be.jpg"
    },
    {
        id: 10,
        title:"Bedebah diujung Tanduk",
        author: "Tere Liye",
        year: 2022,
        description: "Cerita ini berawal dari sebuah klub pertarung tinju yang diikuti oleh Thomas. Thomas adalah seorang konsultan top yang dikenal hampir seluruh dunia. Awalnya cerita ini adalah pertarungan menarik yakni Thomas melawan si Babi Hutan a.k.a Bujang (MC novel pulang, pergi). Pertarungan itu berlangsung tiga ronde dengan hasil draw.",
        image: "https://i.pinimg.com/1200x/54/7a/83/547a839f445222546828e0e51209db1a.jpg"
    },
]
export default dataBook;