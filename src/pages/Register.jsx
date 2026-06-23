import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../supabase/client";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleRegister = async (e) => {
  e.preventDefault();

  console.log("EMAIL:", email);
  console.log("PASSWORD:", password);

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });

  console.log(data);
  console.log(error);

  if (error) {
    alert(error.message);
    return;
  }
};

  return (
    <div className="container">
      <form onSubmit={handleRegister}>
        <h2>Register</h2>

       <input
  type="email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>

<input
  type="password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
/>

        <button type="submit">
          Register
        </button>

        <p>
          Account bormi?
          <Link to="/">
            {" "}
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Register;