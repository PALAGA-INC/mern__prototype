import React, { useState, useEffect, useContext } from "react";
import { GlobalState } from "../../GlobalState";
import { Link } from "react-router-dom";
import icon from "../assets/icon/icon.svg";
import logo from "../assets/icon/logo.svg";
import user from "../assets/icon/user.svg";
import bag from "../assets/icon/bag.svg";
import home from "../assets/icon/home.svg";
import axios from "axios";

const Navbar = () => {
  const STATE = useContext(GlobalState);
  const USER = STATE.USER[0];
  const TOKEN = STATE.TOKEN[0];
  const [ISADMIN] = STATE.ISADMIN;
  const [ISLOGGED] = STATE.ISLOGGED;

  const [fix, setFix] = useState(false);
  const [toggle, setToggle] = useState(false);

  useEffect(() => {
    const handleScrool = () => {
      if (window.pageYOffset >= 100) {
        setFix(true);
      } else {
        setFix(false);
      }
    };

    if (!USER) return null;
      window.addEventListener("scroll", handleScrool);
    return () => {
      window.removeEventListener("scroll", handleScrool);
    };
  }, [TOKEN, USER]);

  const handleLogout = async () => {
    await axios.get("/api/user/logout");
    localStorage.removeItem("firstlogin");
    window.location.href = "/";
  };

  const routers = () => {
    if (!ISLOGGED)
      return (
        <>
          <button
            id="btn__login"
            onClick={() => (window.location.href = "/login")}
          >
            Login
          </button>
          <button
            id="btn__signup"
            onClick={() => (window.location.href = "/signup")}
          >
            Signup
          </button>
          <button id="btn__logout" onClick={handleLogout}>
            Logout
          </button>
        </>
      );
    if (ISLOGGED)
      return (
        <>
          <button
            id="btn__login"
            onClick={() => (window.location.href = "/login")}
          >
            Login
          </button>
          <button
            id="btn__signup"
            onClick={() => (window.location.href = "/signup")}
          >
            Signup
          </button>
          <button
            id="btn__profile"
            onClick={() => (window.location.href = "/profile")}
          >
            Profile
          </button>
          {ISADMIN ? (
            <button
              id="btn__create"
              onClick={() => (window.location.href = "/create_product")}
            >
              Create Product
            </button>
          ) : (
            <button
              id="btn__history"
              onClick={() => (window.location.href = "/shoping_history")}
            >
              History
            </button>
          )}
          <button id="btn__logout" onClick={handleLogout}>
            {" "}
            Logout{" "}
          </button>
        </>
      );
  };

  return (
    <>
      <div className="cart__user__bottom">
        <div className="cart__user__bottom__wrapper">
          <div className=" home">
            <Link to="/">
              <img src={home} alt="home" />
            </Link>
          </div>
          <div className="user" onClick={() => setToggle(!toggle)}>
            <div className="avatar__wrapper">
              <img src={USER ? USER.avatar : user} alt="" />
            </div>

            <div className={`btn__group ${toggle}`}>{routers()}</div>
          </div>
          <div className=" cart">
            <Link to="/cart">
              <img src={bag} alt="cart" />
              <span>5</span>
            </Link>
          </div>
        </div>
      </div>
      <div className={fix ? "navbar fixed" : "navbar"}>
        <div className="navbar__wrapper">
          <div className="logo">
            <Link to="/">
              <img src={logo} alt="logo" width={90} />
            </Link>
          </div>
          <div className="icon">
            <Link to="/">
              <img src={icon} alt="icon" height={43} />
            </Link>
          </div>
          <div className="cart__user">
            <div className="user" onClick={() => setToggle(!toggle)}>
              <div className="avatar__wrapper">
                <img src={USER ? USER.avatar : user} alt="" />
              </div>

              <div className={`btn__group ${toggle}`}>{routers()}</div>
            </div>
            <div className="cart">
              <Link to="/user">
                <img src={bag} alt="cart" />
                <span>5</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
