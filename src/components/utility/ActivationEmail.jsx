import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Navbar from "./Navbar";

import NotificationErr from "../utility/NotificationErr";
import NotificationSuccess from "../utility/NotificationSuccess";

function ActivationEmail() {
  const { activation_token } = useParams();
  const [err, setErr] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (activation_token) {
      const activationEmail = async () => {
        try {
          const res = await axios.post("/api/user/activation", {
            activation_token,
          });

          setSuccess(res.data.msg);

          setTimeout(() => {
            window.location.href = "/login";
          }, 2000);
        } catch (err) {
          err.response.data.msg && setErr(err.response.data.msg);
        }
      };

      activationEmail();
    }
  }, [activation_token]);

  return (
    <div>
      <Navbar />
      {err && <NotificationErr errMsg={err} />}
      {success && <NotificationSuccess successMsg={success} />}
    </div>
  );
}

export default ActivationEmail;
