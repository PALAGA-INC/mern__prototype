import React, { useState } from "react";
import "../styles/Notification.css";
import erroricon from "../assets/icon/erroricon.svg"

const NotificationErr = ({errMsg, locUrl}) => {
  const [classBody, setClassBody] = useState("msg__body__open");

  // setTimeout(() => {
  //     setClassBody("msg__body__close")
  // }, 3000);

  return (
    <div className={`notif__body ${classBody}`}>
      <div className="msg__container err"><img src={erroricon} alt="" width={20}/>{errMsg}</div>
    </div>
  );
};

export default NotificationErr;
