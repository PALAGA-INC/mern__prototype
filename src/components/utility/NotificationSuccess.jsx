import React, { useState } from "react";
import "../styles/Notification.css";
import xwhite from "../assets/icon/xwhite.svg";

const NotificationSuccess = ({ successMsg, locUrl }) => {
  const [classBody, setClassBody] = useState("msg__body__open");

  return (
    <div className={classBody}>
      <div className="msg__container success">{successMsg}</div>
      <button
        onClick={() => {
          setClassBody("msg__body__close");
          window.location.href = locUrl
        }}
      >
        <img src={xwhite} alt="" width={11} />
      </button>
    </div>
  );
};

export default NotificationSuccess;
