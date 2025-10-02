import React, { useState, useRef } from 'react'
import styles from "../styles/book.module.css"
import dataBook from '../utils/BookData';
import Homes from '../Pages/home_router';


function NewBook() {
    const bookContainerRef = useRef (null); //salin data book awal// Reff untuk container produk
    const handleClick = () => {
        const   newBook = {
            id: dataBook.length + 1,
            title: "Pulang-Pergi",
            author: "Tere Liye",
            year: 2022,
            description: "Bercerita tentang Bujang yang kembali harus berpetualang setelah pergi dan pulang. Saat Bujang sedang berada di pusara mamak dan bapaknya, Bujang mendapatkan sebuah pesan dari Krestiny Otets, pemimpin brotherhood Bratva. Isi pesan tersebut adalah perintah untuk Bujang dalam dua hari kedepan untuk bertunangan dengan Maria, putri Otets.",
            image: "https://i.pinimg.com/1200x/0b/2a/65/0b2a655a037245c493e57a2313f47f73.jpg",
        };
        dataBook.push(newBook);
        //menambhakan book baru ke dalam array

        // Menambahkan book baru ke dalam DOM menggunakan ref
        if (bookContainerRef.current) {
            const newbooksElement = document.createElement("div");
            newbooksElement.className = styles.card;
            newbooksElement.innerHTML = `
            <img src="${newBook.image}" alt="${newBook.title}"/>
            <h3>${newBook.author}</h3>
            <p>year: ${newBook.year}</p>
            <p>description: ${newBook.description}</p>
            `;
            bookContainerRef.current.appendChild(newbooksElement);
        }
        console.log(" Buku Terbaru:", dataBook);
        alert("Buku terbaru berhasil ditambhakan! Silahkan cek di browser");
    };
    return (
        <div className={styles.bookContainer}>
            <h1 className={styles.title}>Daftar Buku</h1>
            <div className={styles.cardContainer} ref={bookContainerRef}>
                {dataBook.map((item) => (
                    <div key={item.id} className={styles.card}>
                        <img src={item.image} alt={item.title}/>
                        <h3>{item.title}</h3>
                        <p>year: {item.year}</p>
                        <p>description: {item.description}</p>
                    </div>
                ))}
                <button onClick={handleClick} className={styles.addButton}>
                    Tambah Buku Baru</button>
            </div>
        </div>
    );
    
}
export default NewBook;