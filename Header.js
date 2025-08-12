
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";

export default function Header() {
    const [user, setUser] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
        });
        return () => unsubscribe();
    }, []);

    const handleLogout = async () => {
        await signOut(auth);
        navigate("/");
    };

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        alert(`Search for: ${searchTerm}`); // Placeholder for search functionality
    };

    return (
        <header style={styles.header}>
            <div style={styles.left}>
                <Link to="/" style={styles.logo}>
                    DEV@Deakin
                </Link>
            </div>

            <form onSubmit={handleSearchSubmit} style={styles.center}>
                <input
                    type="text"
                    placeholder="Search..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={styles.searchInput}
                />
            </form>

            <div style={styles.right}>
                <button
                    style={styles.button}
                    onClick={() => alert("Post clicked!")}
                    type="button"
                >
                    Post
                </button>
                {user ? (
                    <button style={styles.button} onClick={handleLogout} type="button">
                        Logout
                    </button>
                ) : (
                    <Link
                        to="/"
                        style={{
                            ...styles.button,
                            textDecoration: "none",
                            color: "#007bff",
                            backgroundColor: "white",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        Login
                    </Link>
                )}
            </div>
        </header>
    );
}

const styles = {
    header: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "10px 20px",
        backgroundColor: "#007bff",
        color: "white",
        position: "sticky",
        top: 0,
        zIndex: 100,
    },
    left: {
        flex: "0 0 auto",
    },
    logo: {
        color: "white",
        fontWeight: "bold",
        fontSize: "1.5em",
    },
    center: {
        flex: "1 1 auto",
        margin: "0 20px",
    },
    searchInput: {
        width: "100%",
        padding: "6px 10px",
        borderRadius: "4px",
        border: "none",
        fontSize: "1em",
    },
    right: {
        flex: "0 0 auto",
        display: "flex",
        gap: "10px",
    },
    button: {
        backgroundColor: "white",
        color: "#007bff",
        border: "none",
        padding: "6px 12px",
        borderRadius: "4px",
        cursor: "pointer",
        fontWeight: "bold",
    },
};
