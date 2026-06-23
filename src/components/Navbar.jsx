import { useNavigate } from "react-router-dom";
import { supabase } from "../supabase/client";

function Navbar() {
  const navigate = useNavigate();

  const logout = async () => {
    await supabase.auth.signOut();

    localStorage.removeItem("user");

    navigate("/");
  };

  return (
    <div className="navbar">
      <h2>Notes App</h2>

      <button onClick={logout}>
        Logout
      </button>
    </div>
  );
}

export default Navbar;