import axios from "axios";
import React, { useState } from "react";
import Navbar from "../utility/Navbar";
import NotificationErr from "../utility/NotificationErr";
import NotificationSuccess from "../utility/NotificationSuccess";

const initState = {
  email: "",
  err: "",
  success: "",
};

const ForgotPassword = () => {
  const [data, setData] = useState(initState);

  const { email, err, success } = data;

  const handleChangeInput = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value, err: "", success: "" });
  };

  const handleSubmit = async () => {
    try {
      const res = await axios.post("/api/user/forgot_password", { email });
      setTimeout(() => {
        window.location.href = "http://mail.google.com/mail/u/0/#inbox";
      }, 2000);
      return setData({ ...data, success: res.data.msg });
    } catch (err) {
      err.response.data.msg && setData({ ...data, err: err.response.data.msg });
    }
  };

  return (
    <>
      <Navbar />
      {err && <NotificationErr errMsg={err} />}
      {success && <NotificationSuccess successMsg={success} />}
      <div className="forgot__password">
        <div className="forgot__password__wrapper">
          <h2>
            Welcome <span>to Honshu</span>
          </h2>
          <h3>enter your email address</h3>
          <div className="forgot__password__email">
            <label htmlFor="email">email*</label>
            <input
              type="email"
              name="email"
              id="email"
              placeholder="email@example.com"
              value={email}
              onChange={handleChangeInput}
            />
          </div>

          <button className="regular" onClick={handleSubmit}>
            Verify your email
          </button>
        </div>
      </div>
    </>
  );
};

export default ForgotPassword;
