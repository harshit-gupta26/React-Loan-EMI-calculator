// src/components/AuthForm.jsx
import React, { useState } from "react";
import { auth } from "../firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";

const AuthForm = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegister, setIsRegister] = useState(false);
  const [error, setError] = useState("");

  const handleAuth = async () => {
    try {
      if (isRegister) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      onLogin(auth.currentUser);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    onLogin(null);
  };

  return (
    <div className="bg-gray-800 p-6 rounded-xl shadow-lg w-full max-w-sm text-center">
      <h2 className="text-2xl font-semibold mb-4">
        {isRegister ? "Register" : "Login"}
      </h2>

      {error && <p className="text-red-400 text-sm mb-2">{error}</p>}

      <input
        type="email"
        placeholder="Email"
        className="w-full mb-3 px-3 py-2 bg-gray-700 rounded-md outline-none text-white"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        className="w-full mb-3 px-3 py-2 bg-gray-700 rounded-md outline-none text-white"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        onClick={handleAuth}
        className="w-full bg-blue-600 hover:bg-blue-700 py-2 rounded-lg font-semibold mt-2"
      >
        {isRegister ? "Register" : "Login"}
      </button>

      <button
        onClick={() => setIsRegister(!isRegister)}
        className="w-full text-sm text-gray-400 mt-3"
      >
        {isRegister
          ? "Already have an account? Login"
          : "Don’t have an account? Register"}
      </button>

      <button
        onClick={handleLogout}
        className="mt-4 text-red-400 text-sm hover:text-red-500"
      >
        Logout
      </button>
    </div>
  );
};

export default AuthForm;
