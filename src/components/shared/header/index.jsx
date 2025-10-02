import { Link } from "react-router";
import React from "react";

export default function Headers(){
    return (
        <>
            <nav className="navbar navbar-expand-lg navbar-dark bg-primary fixed-top">
                <div className="container-fluid">
                    <Link to="/" className="navbar-brand">
                        <i className="fa-solid fa-book me-2"></i>
                        BookStore</Link>
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarNav"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav ms-auto">
                            <li className="nav-item">
                                <Link to="/" className="nav-link active" >Home</Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/book" className="nav-link" >Book</Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/new" className="nav-link" >NewBook</Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/tim" className="nav-link" >Team</Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/contect" className="nav-link" >Contact</Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        </>
    )
}    