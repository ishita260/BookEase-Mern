
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/ForgotPassword.css";

function ForgotPassword() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (newPassword.length < 6) {
            alert("Password must be at least 6 characters long.");
            return;
        }

        if (newPassword !== confirmPassword) {
            alert("Passwords do not match.");
            return;
        }

        try {
            const response = await fetch(
                "http://localhost:5000/api/auth/forgot-password",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        email,
                        newPassword,
                        confirmPassword,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || "Something went wrong.");
                return;
            }

            alert(data.message);

            setEmail("");
            setNewPassword("");
            setConfirmPassword("");

            navigate("/login");

        } catch (error) {
            console.error("Forgot password error:", error);
            alert("Unable to connect to server. Please try again.");
        }
    };

    return (
        <main className="forgot-page">
            <button
                className="back-btn"
                onClick={() => navigate("/login")}
            >
                ← Back
            </button>

            <div className="forgot-container">
                <h1>Forgot Password</h1>

                <p>
                    Enter your registered email address and create a new password.
                </p>

                <form onSubmit={handleSubmit}>
                    <input
                        type="email"
                        placeholder="Email Address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <input
                        type="password"
                        placeholder="New Password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        minLength={6}
                        required
                    />

                    <input
                        type="password"
                        placeholder="Confirm New Password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        minLength={6}
                        required
                    />

                    <button type="submit">
                        Reset Password
                    </button>
                </form>
            </div>
        </main>
    );
}

export default ForgotPassword;
