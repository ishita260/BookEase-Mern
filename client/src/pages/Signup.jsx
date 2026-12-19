
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Signup.css";
import image2 from "../assets/image2.png";
import { FaEye, FaEyeSlash } from "react-icons/fa";

function Signup() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (
            !formData.fullName.trim() ||
            !formData.email.trim() ||
            !formData.password ||
            !formData.confirmPassword
        ) {
            alert("Please fill all fields.");
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            alert("Passwords do not match.");
            return;
        }

        if (formData.password.length < 6) {
            alert("Password must be at least 6 characters long.");
            return;
        }

        try {
            setLoading(true);

            const response = await fetch(
                "http://localhost:5000/api/auth/signup",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        fullName: formData.fullName,
                        email: formData.email,
                        password: formData.password,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || "Signup failed.");
                return;
            }

            alert("Account Created Successfully!");
            navigate("/login");

        } catch (error) {
            console.error("Signup Error:", error);
            alert("Unable to connect to server. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="signup-page">

            <button
                className="back-btn"
                onClick={() => navigate("/")}
            >
                ← Back
            </button>

            <section className="signup-container">

                <div className="signup-left">
                    <div className="image-circle">
                        <img
                            src={image2}
                            alt="Reading Illustration"
                            className="signup-image"
                        />
                    </div>
                </div>

                <div className="signup-right">

                    <h1>Create Your Account</h1>

                    <p className="signup-subtitle">
                        Join BookEase and start your reading journey today.
                    </p>

                    <form onSubmit={handleSubmit}>

                        <input
                            type="text"
                            name="fullName"
                            placeholder="Full Name"
                            value={formData.fullName}
                            onChange={handleChange}
                        />

                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={formData.email}
                            onChange={handleChange}
                        />

                        <div className="password-field">
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Password"
                                value={formData.password}
                                onChange={handleChange}
                            />

                            <span
                                className="eye-icon"
                                onClick={() =>
                                    setShowPassword(!showPassword)
                                }
                            >
                                {showPassword ? <FaEyeSlash /> : <FaEye />}
                            </span>
                        </div>

                        <div className="password-field">
                            <input
                                type={showConfirmPassword ? "text" : "password"}
                                name="confirmPassword"
                                placeholder="Confirm Password"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                            />

                            <span
                                className="eye-icon"
                                onClick={() =>
                                    setShowConfirmPassword(!showConfirmPassword)
                                }
                            >
                                {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                            </span>
                        </div>

                        <button type="submit" disabled={loading}>
                            {loading ? "Creating Account..." : "Create Account"}
                        </button>

                    </form>

                    <p>
                        Already have an account?

                        <button
                            type="button"
                            onClick={() => navigate("/login")}
                        >
                            Sign In
                        </button>
                    </p>

                </div>

            </section>

        </main>
    );
}

export default Signup;
