import React, { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

const Profile = () => {
  const [user, setUser] = useState({ email: "" });
  const [email, setEmail] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await API.get("/auth/profile");
        setUser(res.data);
        setEmail(res.data.email);
      } catch (err) {
        alert("Failed to fetch profile");
      }
    };
    fetchProfile();
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await API.put("/auth/profile", { email });
      setUser(res.data);
      alert("Profile updated successfully!");
    } catch (err) {
      alert("Failed to update profile");
    }
  };

  return (
    <div>
      <Navbar />
      <div className="max-w-md mx-auto mt-10 p-4 border rounded shadow">
        <h2 className="text-2xl mb-4">Profile</h2>
        <form onSubmit={handleUpdate} className="flex flex-col gap-4">
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-2 border"
          />
          <button type="submit" className="bg-blue-600 text-white p-2">
            Update Profile
          </button>
        </form>
        <div className="mt-4">
          <p><strong>Current Email:</strong> {user.email}</p>
        </div>
      </div>
    </div>
  );
};

export default Profile;
