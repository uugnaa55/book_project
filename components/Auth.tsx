
"use client";

import { useEffect, useState } from "react";

type User = {
  name: string;
  email: string;
};

type StoredUser = User & {
  password: string;
};

export default function Auth() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("bookCurrentUser");

      if (saved) {
        const parsed = JSON.parse(saved) as User;
        if (parsed.name && parsed.email) {
          setUser(parsed);
        }
      }
    } catch {
      localStorage.removeItem("bookCurrentUser");
    }

    setReady(true);
  }, []);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    const cleanEmail = email.trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setMessage("Please enter a valid email.");
      return;
    }

    if (password.length < 6) {
      setMessage("Password must be at least 6 characters.");
      return;
    }

    if (mode === "register" && name.trim().length < 2) {
      setMessage("Name must be at least 2 characters.");
      return;
    }

    let users: StoredUser[] = [];

    try {
      users = JSON.parse(
        localStorage.getItem("bookDemoUsers") || "[]"
      ) as StoredUser[];

      if (!Array.isArray(users)) users = [];
    } catch {
      users = [];
    }

    if (mode === "register") {
      const exists = users.some(
        (item) => item.email === cleanEmail
      );

      if (exists) {
        setMessage("This email is already registered.");
        return;
      }

      const newUser: StoredUser = {
        name: name.trim(),
        email: cleanEmail,
        password,
      };

      localStorage.setItem(
        "bookDemoUsers",
        JSON.stringify([...users, newUser])
      );

      const currentUser: User = {
        name: newUser.name,
        email: newUser.email,
      };

      localStorage.setItem(
        "bookCurrentUser",
        JSON.stringify(currentUser)
      );

      setUser(currentUser);
      setPassword("");
      setMessage("");
    } else {
      const found = users.find(
        (item) =>
          item.email === cleanEmail &&
          item.password === password
      );

      if (!found) {
        setMessage("Incorrect email or password.");
        return;
      }

      const currentUser: User = {
        name: found.name,
        email: found.email,
      };

      localStorage.setItem(
        "bookCurrentUser",
        JSON.stringify(currentUser)
      );

      setUser(currentUser);
      setPassword("");
      setMessage("");
    }
  }

  function handleLogout() {
    localStorage.removeItem("bookCurrentUser");
    setUser(null);
    setPassword("");
    setMessage("");
    setMode("login");
  }

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "12px",
    marginBottom: "12px",
    border: "1px solid #cbd5e1",
    borderRadius: "8px",
    backgroundColor: "#ffffff",
    color: "#0f172a",
  };

  if (!ready) {
    return (
      <div style={{ textAlign: "center", padding: "20px" }}>
        Loading account...
      </div>
    );
  }

  if (user) {
    return (
      <section
        style={{
          backgroundColor: "#ffffff",
          borderRadius: "14px",
          padding: "24px",
          border: "1px solid #e2e8f0",
          maxWidth: "450px",
          margin: "0 auto",
          textAlign: "center",
          color: "#0f172a",
        }}
      >
        <h2 style={{ fontSize: "24px", fontWeight: "bold" }}>
          Welcome, {user.name}! 👋
        </h2>

        <p style={{ color: "#64748b", marginTop: "8px" }}>
          {user.email}
        </p>

        <p style={{ marginTop: "15px" }}>
          You are logged in.
        </p>

        <button
          type="button"
          onClick={handleLogout}
          style={{
            backgroundColor: "#dc2626",
            color: "#ffffff",
            padding: "12px 24px",
            borderRadius: "8px",
            marginTop: "20px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </section>
    );
  }

  return (
    <section
      style={{
        maxWidth: "450px",
        margin: "0 auto",
        padding: "25px",
        backgroundColor: "#ffffff",
        borderRadius: "14px",
        border: "1px solid #e2e8f0",
        color: "#0f172a",
      }}
    >
      <h2
        style={{
          fontSize: "26px",
          fontWeight: "bold",
          textAlign: "center",
          marginBottom: "20px",
        }}
      >
        {mode === "login" ? "Login" : "Register"}
      </h2>

      <form onSubmit={handleSubmit}>
        {mode === "register" && (
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            style={inputStyle}
          />
        )}

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          style={inputStyle}
        />

        <input
          type="password"
          placeholder="Password (minimum 6 characters)"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          style={inputStyle}
        />

        {message && (
          <p
            role="alert"
            style={{
              color: "#dc2626",
              marginBottom: "12px",
              fontSize: "14px",
            }}
          >
            {message}
          </p>
        )}

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: "#2563eb",
            color: "#ffffff",
            borderRadius: "8px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          {mode === "login" ? "Login" : "Create Account"}
        </button>
      </form>

      <p
        style={{
          textAlign: "center",
          marginTop: "20px",
          fontSize: "14px",
        }}
      >
        {mode === "login"
          ? "Don't have an account?"
          : "Already have an account?"}
      </p>

      <button
        type="button"
        onClick={() => {
          setMode(mode === "login" ? "register" : "login");
          setMessage("");
          setPassword("");
        }}
        style={{
          display: "block",
          margin: "10px auto 0",
          color: "#2563eb",
          fontWeight: "bold",
          cursor: "pointer",
        }}
      >
        {mode === "login" ? "Register Here" : "Login Here"}
      </button>
    </section>
  );
}
