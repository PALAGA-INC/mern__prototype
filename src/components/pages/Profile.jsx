import React, { useState, useEffect, useContext } from "react";
import { GlobalState } from "../../GlobalState";
import axios from "axios";
import Navbar from "../utility/Navbar";
import { Link } from "react-router-dom";

import openeyes from "../assets/icon/openeyes.svg";
import closeeyes from "../assets/icon/closeeyes.svg";
import editicon from "../assets/icon/editicon.svg";

import NotificationErr from "../utility/NotificationErr";
import NotificationSuccess from "../utility/NotificationSuccess";

const loc = "Hoshu Profile";

const initState = {
  name: "",
  password: "",
  cf__password: "",
  err: "",
  success: "",
};

const Profile = () => {
  const STATE = useContext(GlobalState);
  const TOKEN = STATE.TOKEN[0];
  const USER = STATE.USER[0];
  const ISADMIN = STATE.ISADMIN[0];
  const USERS = STATE.USERS[0];

  const [data, setData] = useState(initState);
  const { name, password, cf__password, success, err } = data;
  const [avatar, setAvatar] = useState(false);
  const [loading, setLoading] = useState(false);
  const [hide, setHide] = useState(false);

  useEffect(() => {
    document.title = loc;
  }, []);

  const passVisibility = (e) => {
    e.preventDefault();
    setHide(!hide);
  };

  

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  const changeAvatar = async (e) => {
    e.preventDefault();
    try {
      
      const file = e.target.files[0];
      let formdata = new FormData();
      formdata.append("file", file);
      setLoading(true);
      const res = await axios.post("/api/image/avatar_upload", formdata, {
        headers: {
          "content-type": "multipart/form-data",
          Authorization: TOKEN,
        },
      });
      setLoading(false);
      setAvatar(res.data.gg);

      setData({ ...data, success: "avatar updated" });
    } catch (err) {
      setData({ ...data, err: err.response.data.msg });
    }
  };

  const updateInfor = async () => {
    try {
      await axios.patch(
        "/api/user/update_user",
        {
          name: name ? name : USER.name,
        },
        { headers: { Authorization: TOKEN } }
      );

      setData({ ...data, success: "profile updated!" });
    } catch (err) {
      setData({ ...data, err: err.response.data.msg });
    }
  };

  const updatePassword = async () => {
    try {
      await axios.post(
        "/api/user/reset_password",
        { password },
        { headers: { Authorization: TOKEN } }
      );
      setData({ ...data, success: "profile updated!" });
    } catch (err) {
      setData({ ...data, err: err.response.data.msg });
    }
  };

  const handleUpdate = () => {
    if (name || avatar) updateInfor();
    if (password) updatePassword();
  };

  return (
    <>
      <Navbar />
      {err && <NotificationErr errMsg={err} locUrl={'/profile'} />}
      {success && <NotificationSuccess successMsg={success} locUrl={'/profile'} />}
      <div className="profile">
        <div className="left__side">
          <h3>{ISADMIN ? "Order History" : "User Collection"}</h3>

          <div style={{ overflowX: "auto" }}>
            <table className="customers">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Admin</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {USERS.map((user) => {
                  return (
                    <tr key={user._id}>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>{user.role === 1 ? "+" : "-"}</td>
                      <td>
                        <Link to="/">edit</Link>
                        <Link to="/">remove</Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
        <div className="right__side">
          <div className="title__avatar">
            <h3>{ISADMIN ? "Admin Profile Update" : "User Profile Update"}</h3>
            <div className="user__avatar">
              <img
                src={avatar ? avatar : USER.avatar}
                alt=""
                className="image__avatar"
              />
              <span>
                <img className="icon__avatar" src={editicon} alt="" />
                <input
                  className="custom-file-input"
                  type="file"
                  name="file"
                  id="file_up"
                  onChange={changeAvatar}
                  multiple
                />
              </span>
            </div>
          </div>

          <div className="form__grup">
            <div className="field__name">
              <label htmlFor="name">name*</label>
              <input
                defaultValue={USER.name}
                type="text"
                name="name"
                id="name"
                placeholder="name"
                onChange={handleChange}
              />
            </div>
            <div className="field__password">
              <label htmlFor="password">password*</label>
              <input
                type={hide ? "text" : "password"}
                name="password"
                id="password"
                placeholder="Example1234!"
                value={password}
                onChange={handleChange}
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
            <div className="field__cf__password">
              <label htmlFor="cf_password">confirm_password*</label>
              <input
                type={hide ? "text" : "password"}
                name="cf__password"
                id="cf__password"
                placeholder="Example1234!"
                value={cf__password}
                onChange={handleChange}
              />
            </div>
            <div className="strike__line"></div>
            <div className="button__update">
              <button disabled={loading} onClick={handleUpdate}>
                Update profile
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Profile;
