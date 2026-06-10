import {
  Link,
  useNavigate
} from "react-router-dom";
import { useEffect, useState } from "react";

function Navbar() {

  const navigate = useNavigate();



  const userInfo = JSON.parse(
    localStorage.getItem("userInfo")
  );



  const userName = userInfo?.user?.name;
  const isAdmin = userInfo?.user?.isAdmin;

  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "dark"
  );

  useEffect(() => {
    document.body.className = theme === "light"
      ? "theme-light"
      : "theme-dark";
    localStorage.setItem("theme", theme);
  }, [theme]);




  const logoutHandler = () => {

    localStorage.removeItem("userInfo");

    navigate("/login");

  };




  return (

    <div className="app-nav">




      {/* LEFT SIDE */}

      <div className="flex items-center gap-5">

        <Link
          to="/"
          className="text-3xl font-bold"
        >
          Travel Planner
        </Link>



        {userInfo && (

          <p className="text-blue-400 font-semibold text-lg">
            Hi, {userName}
          </p>

        )}

      </div>




      {/* RIGHT SIDE */}

      <div className="flex gap-5 items-center">

        <Link
          to="/"
          className="hover:text-blue-400"
        >
          Home
        </Link>




        <Link
          to="/create-trip"
          className="hover:text-blue-400"
        >
          Create Trip
        </Link>




        <Link
          to="/trips"
          className="hover:text-blue-400"
        >
          Trips
        </Link>

        {isAdmin && (

          <Link
            to="/admin"
            className="hover:text-blue-400"
          >
            Admin
          </Link>

        )}




        {!userInfo && (

          <Link
            to="/login"
            className="hover:text-blue-400"
          >
            Login
          </Link>

        )}




        {userInfo && (

          <button
            onClick={logoutHandler}
            className="hover:text-red-400"
          >
            Logout
          </button>

        )}

        <button
          type="button"
          onClick={() =>
            setTheme(theme === "light" ? "dark" : "light")
          }
          className="theme-toggle"
          title="Toggle theme"
        >
          {theme === "light" ? "Dark" : "Light"}
        </button>

      </div>

    </div>

  );

}

export default Navbar;
