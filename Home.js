// src/pages/Home.js
import React from "react";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

export default function Home() {
    const navigate = useNavigate();

    const handleLogout = async () => {
        await signOut(auth);
        navigate("/");
    };

    return (
        <div className="container">
            <h1>Welcome to DEV@Deakin</h1>
            <button onClick={handleLogout}>Logout</button>
        </div>
    );
}
