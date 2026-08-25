import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Navbar from "../utility/Navbar";

import google from "../assets/icon/google.svg";
import openeyes from "../assets/icon/openeyes.svg";
import closeeyes from "../assets/icon/closeeyes.svg";

import NotificationErr from "../utility/NotificationErr";
import NotificationSuccess from "../utility/NotificationSuccess";
const loc = "Hoshu Signup";

const initState = {
  name: "",
  email: "",
  password: "",
  cf_password: "",
  success: "",
  err: "",
};

const isMatch = (r, j) => {
  if (r === j) return true;
  return false;
};

const Signup = () => {
  const [user, setUser] = useState(initState);
  const { name, email, password, cf_password, success, err } = user;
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

    if (!isMatch(password, cf_password))
      return setUser({
        ...user,
        err: "please retype you password! // Min 1 uppercase letter.// Min 1 lowercase letter.// Min 1 special character.// Min 1 number.// Min 8 characters.// Max 30 characters.",
      });
    try {
      const res = await axios.post("/api/user/signup", {
        name,
        email,
        password,
      });

      setUser({ ...user, success: res.data.msg });
    } catch (err) {
      err.response.data.msg && setUser({ ...user, err: err.response.data.msg });
    }
  };

  return (
    <>
      <Navbar />
      {err && <NotificationErr errMsg={err} locUrl={'/signup'}/>}
      {success && <NotificationSuccess successMsg={success} locUrl={'/signup'}/>}
      <div className="signup">
        <div className="signup__wrapper">
          <h2>
            Welcome <span>to Honshu</span>
          </h2>
          <h3>signup to continue</h3>
          <form onSubmit={handleSubmit}>
            <button className="google">
              <img
                src={google}
                alt="google"
                width={18}
                style={{ marginRight: "8px" }}
              />
              Sign up with Google
            </button>
            <p>or Sign up with name & Email</p>
            <div className="strike__line"></div>

            <div className="signup__name">
              <label htmlFor="name">name*</label>
              <input
                onChange={handleChangeInput}
                type="text"
                name="name"
                id="name"
                placeholder="name"
                value={name}
              />
            </div>
            <div className="signup__email">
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
            <div className="signup__password">
              <label htmlFor="password">password*</label>
              <input
                onChange={handleChangeInput}
                type={hide ? "text" : "password"}
                name="password"
                id="password"
                placeholder="Example1234!"
                value={password}
              />
              <button
                className="btn__vb"
                name="password"
                onClick={passVisibility}
              >
                {hide ? (
                  <img src={closeeyes} alt="" width={18.24} />
                ) : (
                  <img src={openeyes} alt="" width={18.24} />
                )}
              </button>
            </div>
            <div className="signup__cf__password">
              <label htmlFor="cf_password">confirm_password*</label>
              <input
                // style={{backgroundColor: "blue"}}
                onChange={handleChangeInput}
                type="password"
                name="cf_password"
                id="cf_password"
                placeholder="Example1234!"
                value={cf_password}
              />
            </div>

            <div className="bottom__section">
              <button type="submit" className="regular">
                Sign Up
              </button>
              <Link to="/login">already have an account?</Link>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default Signup;

