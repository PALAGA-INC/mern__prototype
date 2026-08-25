import React, { useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import Navbar from "../utility/Navbar";

import openeyes from "../assets/icon/openeyes.svg";
import closeeyes from "../assets/icon/closeeyes.svg";

import NotificationErr from "../utility/NotificationErr";
import NotificationSuccess from "../utility/NotificationSuccess";

const initState = {
  password: "",
  cf_password: "",
  success: "",
  err: "",
};

const isMatch = (r, j) => {
  if (r === j) return true;
  return false;
};

const ResetPassword = () => {
  const [data, setData] = useState(initState);
  const [hide, setHide] = useState(false);
  const { token } = useParams();
  const { password, cf_password, success, err } = data;

  const handleChangeInput = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value, err: "", success: "" });
  };

  const passVisibility = (e) => {
    e.preventDefault();
    setHide(!hide);
  };
  
  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (!isMatch(password, cf_password))
      return setData({ ...data, err: "invalid password" });
    try {
      const res = await axios.post(
        "/api/user/reset_password",
        { password },
        { headers: { Authorization: token } }
      );
      setData({ ...data, success: res.data.msg });
      setTimeout(() => {
        localStorage.removeItem("firstLogin");
        window.location.href = `/login`;
      }, 2000);
    } catch (err) {
      err.response.data.msg && setData({ ...data, err: err.response.data.msg });
    }
  };

  return (
    <>
      <Navbar />
      {err && <NotificationErr errMsg={err} />}
      {success && <NotificationSuccess successMsg={success} />}
      <div className="reset__password">
        <div className="reset__password__wrapper">
          <h2>
            Welcome <span>to Honshu</span>
          </h2>
          <h3>create new password</h3>

          <div className="reset__password__password">
            <label htmlFor="password">password*</label>
            <input
              type={hide ? "text" : "password"}
              name="password"
              id="password"
              value={password}
              placeholder="enter your new password"
              onChange={handleChangeInput}
            />
            <i className="btn__vb" name="password" onClick={passVisibility}>
              {hide ? (
                <img src={closeeyes} alt="" width={18.24} />
              ) : (
                <img src={openeyes} alt="" width={18.24} />
              )}
            </i>
          </div>

          <div className="reset__password__cf__password">
            <label htmlFor="cf_password">password confirm*</label>
            <input
              type="password"
              name="cf_password"
              id="cf_password"
              value={cf_password}
              placeholder="confirm your new password!"
              onChange={handleChangeInput}
            />
          </div>
          <div className="reset__password__btn__section">
            <label className="note">
              Min 1 uppercase letter,Min 1 lowercase letter,Min 1 special
              character,Min 1 number,Min 8 characters,Max 30 characters.
            </label>
            <button className="regular" onClick={handleResetPassword}>
              Reset your password!
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ResetPassword;
