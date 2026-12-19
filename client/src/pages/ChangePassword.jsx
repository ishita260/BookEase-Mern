
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import "../styles/ChangePassword.css";

function ChangePassword() {
    const navigate = useNavigate();

    const [passwords, setPasswords] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
    });

    const [showCurrent, setShowCurrent] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const handleChange = (e) => {
        setPasswords({
            ...passwords,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (passwords.newPassword !== passwords.confirmPassword) {
            alert("New passwords do not match!");
            return;
        }

        if (passwords.newPassword.length < 6) {
            alert("New password must be at least 6 characters long!");
            return;
        }

        const token = localStorage.getItem("bookeaseToken");

        if (!token) {
            alert("Please login first!");
            navigate("/login");
            return;
        }

        try {
            const response = await fetch(
                "http://localhost:5000/api/auth/change-password",
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                        currentPassword: passwords.currentPassword,
                        newPassword: passwords.newPassword,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || "Password update failed!");
                return;
            }

            alert("Password changed successfully! Please login again.");

            localStorage.removeItem("bookeaseToken");
            navigate("/login");

        } catch (error) {
            console.error("Change Password Error:", error);
            alert("Unable to connect to server. Please try again.");
        }
    };

    return (
        <div className="change-password-page">
            <div className="change-password-card">

                <button
                    type="button"
                    className="password-back-btn"
                    onClick={() => navigate(-1)}
                >
                    ← Back
                </button>

                <div className="password-icon">🔐</div>

                <h1>Change Password</h1>

                <p className="password-subtitle">
                    Keep your account secure with a strong password.
                </p>

                <form onSubmit={handleSubmit}>

                    <label>Current Password</label>
                    <div className="password-input-wrapper">
                        <input
                            type={showCurrent ? "text" : "password"}
                            name="currentPassword"
                            placeholder="Enter current password"
                            value={passwords.currentPassword}
                            onChange={handleChange}
                            required
                        />
                        <button
                            type="button"
                            className="toggle-password"
                            onClick={() => setShowCurrent(!showCurrent)}
                        >
                            {showCurrent ? <FaEyeSlash /> : <FaEye />}
                        </button>
                    </div>

                    <label>New Password</label>
                    <div className="password-input-wrapper">
                        <input
                            type={showNew ? "text" : "password"}
                            name="newPassword"
                            placeholder="Enter new password"
                            value={passwords.newPassword}
                            onChange={handleChange}
                            minLength="6"
                            required
                        />
                        <button
                            type="button"
                            className="toggle-password"
                            onClick={() => setShowNew(!showNew)}
                        >
                            {showNew ? <FaEyeSlash /> : <FaEye />}
                        </button>
                    </div>

                    <label>Confirm New Password</label>
                    <div className="password-input-wrapper">
                        <input
                            type={showConfirm ? "text" : "password"}
                            name="confirmPassword"
                            placeholder="Confirm new password"
                            value={passwords.confirmPassword}
                            onChange={handleChange}
                            minLength="6"
                            required
                        />
                        <button
                            type="button"
                            className="toggle-password"
                            onClick={() => setShowConfirm(!showConfirm)}
                        >
                            {showConfirm ? <FaEyeSlash /> : <FaEye />}
                        </button>
                    </div>

                    <button type="submit" className="change-password-btn">
                        Update Password
                    </button>

                </form>
            </div>
        </div>
    );
}

export default ChangePassword;
