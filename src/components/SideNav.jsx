// Visas genom en sidenav, se detta så förstår ni https://t.ly/PFbQq
// Tips: https://t.ly/iaWJa
// ○ Visa endast en logout knapp som loggar ut, rensar token & redirectas till Login-
// sidan.

import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function SideNav() {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="sidenav">
      <button onClick={handleLogout}>Logout</button>
    </nav>
  );
}
