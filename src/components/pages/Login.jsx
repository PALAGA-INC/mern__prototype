import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import google from "../assets/icon/google.svg";
import openeyes from "../assets/icon/openeyes.svg";
import closeeyes from "../assets/icon/closeeyes.svg";
import Navbar from "../utility/Navbar";
import NotificationErr from "../utility/NotificationErr";

const loc = "Hoshu Login";

const initState = {
  email: "",
  password: "",
  success: "",
  err: "",
};

const Login = () => {
  const [user, setUser] = useState(initState);
  const { email, password, err } = user;
  const [hide, setHide] = useState(false);

  useEffect(() => {
    document.title = loc;
  }, []);

  const handleChangeInput = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value, success: "", err: "" });
  };
  const passVisibility = (e) => {
    e.preventDefault();
    setHide(!hide);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("/api/user/login", {
        email,
        password,
      });

      setUser({ ...user, success: res.data.msg });

      localStorage.setItem("firstLogin", true);

      window.location.href = "/";
    } catch (err) {
      err.response.data.msg && setUser({ ...user, err: err.response.data.msg });
    }
  };
  return (
    <>
      <Navbar />
      {err && <NotificationErr errMsg={err} locUrl={'/login'}/>}
      <div className="login">
        <div className="login__wrapper">
          <h2>
            Welcome <span>to Honshu</span>
          </h2>
          <h3>login to continue</h3>

          <form onSubmit={handleSubmit}>
            <button className="google">
              <img
                src={google}
                alt="google"
                width={18}
                style={{ marginRight: "8px" }}
              />
              Sign in with Google
            </button>

            <p>or login with name & Email</p>
            <div className="strike__line"></div>

            <div className="login__email">
              <label htmlFor="email">email*</label>
              <input
                onChange={handleChangeInput}
                type="text"
                name="email"
                id="email"
                placeholder="email@sample.com"
                value={email}
              />
            </div>
            <div className="login__password">
              <label htmlFor="password">password*</label>
              <input
                onChange={handleChangeInput}
                type={hide ? "text" : "password"}
                name="password"
                id="password"
                placeholder="enter your password"
                value={password}
              />
              <i className="btn__vb" name="password" onClick={passVisibility}>
                {hide ? <img src={closeeyes} alt="" width={18.24} /> : <img src={openeyes} alt="" width={18.24} />
                }
              </i>
            </div>
            <div className="bottom__section">
              <button className="regular" type="submit">
                Login
              </button>
              <Link className="forgot__password" to="/forgot_password">
                Forgot Password?
              </Link>
            </div>
            <Link className="not__registered" to="/signup">
              Not registered yet?{"_"}
              <span> Create an Account</span>
            </Link>
          </form>
        </div>
      </div>
    </>
  );
};

export default Login;
