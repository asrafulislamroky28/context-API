import React, { useState, useContext } from "react";
import UserContext from "../context/UserContext.js";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const { setUser } = useContext(UserContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    // set logged user in context
    setUser({ username, password });

    // clear inputs after submit
    setUsername("");
    setPassword("");
  };

  return (
    <form onSubmit={handleSubmit} autoComplete="off">
      <h2>Login</h2>

      <input
        type="text"
        name="username"                // helps browser identify field
        autoComplete="username"        // hint to browser
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="username"
      />

      <input
        type="password"
        name="password"
        autoComplete="current-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="password"
      />

      <button type="submit">Submit</button>
    </form>
  );
}

export default Login;
