import React, { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import "../styles/Login.css";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const handleLogin = (e) => {

        e.preventDefault();

        if(email === "" || password === ""){

            alert("Please fill all fields");

            return;
        }

        navigate("/dashboard");
    };

    return (

        <div className="main-container">

            {/* LEFT SECTION */}

            <div className="left-section">

                <h1>Online Exam Portal</h1>

                <p>
                    Attend MCQ exams, coding tests and track your performance.
                </p>

            </div>

            {/* RIGHT SECTION */}

            <div className="right-section">

                <form className="login-box" onSubmit={handleLogin}>

                    <h2>Login</h2>

                    <input
                        type="email"
                        placeholder="Enter Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <input
                        type="password"
                        placeholder="Enter Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <button type="submit">
                        Login
                    </button>

                    <p className="register-text">

                        Don't have an account?

                        <Link to="/register">
                            <span> Register</span>
                        </Link>

                    </p>

                </form>

            </div>

        </div>
    );
}

export default Login;