
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Profile.css";

function Profile() {
    const navigate = useNavigate();

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const token = localStorage.getItem("bookeaseToken");

                if (!token) {
                    navigate("/login", { replace: true });
                    return;
                }

                const response = await fetch(
                    "http://localhost:5000/api/auth/Profile",
                    {
                        method: "GET",
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.message || "Unable to fetch profile."
                    );
                }

                setUser(data.user);

            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem("bookeaseToken");
        localStorage.removeItem("bookeaseUser");

        navigate("/login", { replace: true });
    };

    if (loading) {
        return <main className="profile-page">Loading profile...</main>;
    }

    if (error) {
        return (
            <main className="profile-page">
                <p>{error}</p>
                <button onClick={() => navigate("/login")}>
                    Go to Login
                </button>
            </main>
        );
    }

    return (
        <main className="profile-page">

            <button
                className="back-btn"
                onClick={() => navigate(-1)}
            >
                ← Back
            </button>

            <div className="profile-card">

                <h1 className="profile-title">
                    My Profile
                </h1>

                <div className="profile-info">

                    <div className="info-row">
                        <span className="label">Name</span>
                        <span className="value">{user?.fullName}</span>
                    </div>

                    <div className="info-row">
                        <span className="label">Email</span>
                        <span className="value">{user?.email}</span>
                    </div>

                    <div className="info-row">
                        <span className="label">Member Since</span>
                        <span className="value">
                            {user?.createdAt
                                ? new Date(user.createdAt).toLocaleDateString(
                                    "en-IN",
                                    {
                                        month: "long",
                                        year: "numeric",
                                    }
                                )
                                : "Not available"}
                        </span>
                    </div>

                </div>

                <div className="profile-buttons">

                    <button onClick={() => navigate("/edit-profile")}>
                        Edit Profile
                    </button>

                    <button onClick={() => navigate("/wishlist")}>
                        My Wishlist
                    </button>

                    <button onClick={() => navigate("/change-password")}>
                        Change Password
                    </button>

                    <button
                        className="logout-btn"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>

                </div>

            </div>

        </main>
    );
}

export default Profile;
