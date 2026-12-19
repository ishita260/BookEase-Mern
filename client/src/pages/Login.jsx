
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";
import image2 from "../assets/image2.png";
import { FaEye, FaEyeSlash } from "react-icons/fa";

function Login() {
    const navigate = useNavigate();

    const [loginData, setLoginData] = useState({
        email: "",
        password: "",
    });

    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setLoginData({
            ...loginData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!loginData.email || !loginData.password) {
            setError("Please fill all fields.");
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(loginData.email)) {
            setError("Please enter a valid email.");
            return;
        }

        try {
            setLoading(true);

            const response = await fetch(
                "http://localhost:5000/api/auth/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        email: loginData.email.trim().toLowerCase(),
                        password: loginData.password,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || "Invalid email or password.");
                return;
            }

            // Save user details and token (if provided)
            if (data.user) {
                localStorage.setItem(
                    "bookeaseUser",
                    JSON.stringify(data.user)
                );
            }

            if (data.token) {
                localStorage.setItem("bookeaseToken", data.token);
            }

            setLoginData({
                email: "",
                password: "",
            });

            alert("Welcome Back!");

            navigate("/dashboard");

        } catch (error) {
            console.error("Login Error:", error);
            setError("Unable to connect to server. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="login-page">

            <button
                className="back-btn"
                onClick={() => navigate("/")}
            >
                ← Back
            </button>

            <section className="login-container">

                <div className="login-left">
                    <div className="image-circle">
                        <img
                            src={image2}
                            alt="Login Illustration"
                            className="login-image"
                        />
                    </div>
                </div>

                <div className="login-right">

                    <h1>Welcome Back</h1>

                    <p className="login-subtitle">
                        Sign in to continue your reading journey with BookEase.
                    </p>

                    <form onSubmit={handleSubmit}>

                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={loginData.email}
                            onChange={handleChange}
                        />

                        <div className="password-field">

                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Password"
                                value={loginData.password}
                                onChange={handleChange}
                            />

                            <span
                                className="eye-icon"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? <FaEyeSlash /> : <FaEye />}
                            </span>

                        </div>

                        <div className="login-options">

                            <label className="remember-me">
                                <input type="checkbox" />
                                Remember Me
                            </label>

                            <button
                                type="button"
                                className="forgot-btn"
                                onClick={() => navigate("/forgot-password")}
                            >
                                Forgot Password?
                            </button>

                        </div>

                        {error && (
                            <p className="error-message">
                                {error}
                            </p>
                        )}

                        <button type="submit" disabled={loading}>
                            {loading ? "Logging in..." : "Login"}
                        </button>

                    </form>

                    <p className="bottom-text">
                        Don't have an account?

                        <button
                            type="button"
                            onClick={() => navigate("/signup")}
                        >
                            Sign Up
                        </button>
                    </p>

                </div>

            </section>

        </main>
    );
}

export default Login;
