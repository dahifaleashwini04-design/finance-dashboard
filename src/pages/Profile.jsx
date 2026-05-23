import React, { useState, useEffect } from "react";

import { auth } from "../firebase";

import {
  signOut
} from "firebase/auth";

const Profile = () => {

  const user = auth.currentUser;

  const [profileImage, setProfileImage] =
    useState("");

  useEffect(() => {

    const savedImage =
      localStorage.getItem("profileImage");

    if (savedImage) {

      setProfileImage(savedImage);

    }

  }, []);

  const handleImageUpload = (e) => {

    const file = e.target.files[0];

    const reader = new FileReader();

    reader.onloadend = () => {

      setProfileImage(reader.result);

      localStorage.setItem(
        "profileImage",
        reader.result
      );

    };

    if (file) {

      reader.readAsDataURL(file);

    }
  };

  const handleLogout = async () => {

    await signOut(auth);

    alert("Logged Out");

  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-10 rounded-3xl shadow-xl w-[400px] text-center">

        <img
          src={
            profileImage ||
            "https://cdn-icons-png.flaticon.com/512/149/149071.png"
          }
          alt="profile"
          className="w-28 h-28 rounded-full mx-auto mb-4 object-cover"
        />

        <h1 className="text-3xl font-bold mb-2">
          User Profile
        </h1>

        <p className="text-gray-600 mb-6">
          {user?.email}
        </p>

        <input
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="mb-6"
        />

        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-6 py-3 rounded-xl hover:bg-red-600"
        >
          Logout
        </button>

      </div>

    </div>
  );
};

export default Profile;