
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/EditProfile.css";

function EditProfile() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        username: "",
        bio: "",
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const token = localStorage.getItem("bookeaseToken");

    // Fetch logged-in user's profile
    useEffect(() => {
        if (!token) {
            navigate("/login");
            return;
        }

        const fetchProfile = async () => {
            try {
                const response = await fetch(
                    "http://localhost:5000/api/auth/profile",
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

                setFormData({
                    fullName: data.user.fullName || "",
                    email: data.user.email || "",
                    username: data.user.username || "",
                    bio: data.user.bio || "",
                });

            } catch (error) {
                alert(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [token, navigate]);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    // Save updated profile
    const handleSubmit = async (e) => {
        e.preventDefault();

        setSaving(true);

        try {
            const response = await fetch(
                "http://localhost:5000/api/auth/profile",
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify(formData),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Profile update failed."
                );
            }

            setFormData({
                fullName: data.user.fullName || "",
                email: data.user.email || "",
                username: data.user.username || "",
                bio: data.user.bio || "",
            });

            alert("Profile updated successfully!");
            navigate("/profile");

        } catch (error) {
            alert(error.message);
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <p>Loading profile...</p>;
    }

    return (
        <main className="edit-profile-page">
            <button
                className="back-btn"
                onClick={() => navigate(-1)}
            >
                ← Back
            </button>

            <div className="edit-card">
                <h1>Edit Profile</h1>

                <form
                    className="edit-form"
                    onSubmit={handleSubmit}
                >
                    <div className="input-group">
                        <label>Full Name</label>
                        <input
                            type="text"
                            name="fullName"
                            placeholder="Enter your name"
                            value={formData.fullName}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label>Email</label>
                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label>Username</label>
                        <input
                            type="text"
                            name="username"
                            placeholder="Username"
                            value={formData.username}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="input-group">
                        <label>Bio</label>
                        <textarea
                            name="bio"
                            rows="4"
                            placeholder="Write something about yourself..."
                            value={formData.bio}
                            onChange={handleChange}
                        />
                    </div>

                    <button
                        type="submit"
                        className="save-btn"
                        disabled={saving}
                    >
                        {saving ? "Saving..." : "Save Changes"}
                    </button>
                </form>
            </div>
        </main>
    );
}

export default EditProfile;
