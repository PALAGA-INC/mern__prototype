import axios from "axios";
import React, { useState, useContext, useEffect } from "react";
import { GlobalState } from "../../GlobalState";
import Navbar from "../utility/Navbar";
import NotificationErr from "../utility/NotificationErr";
import NotificationSucces from "../utility/NotificationSuccess";
import imageadd from "../assets/icon/imageadd.svg";
import variantadd from "../assets/icon/variantadd.svg";
import { v4 as uuidv4 } from 'uuid';

const initState = {
  title: "",
  price: "",
  subtitle: "",
  description: "",
  category: "",
};

const CreateProduct = () => {
  const STATE = useContext(GlobalState);
  const [CATEGORY] = STATE.CATEGORY;
  const [TOKEN] = STATE.TOKEN;

  const [data, setData] = useState(initState);
  const [vnt, setVnt] = useState({ variant: "" });
  const [vntBucket, setVntBucket] = useState([]);
  const [src, setSrc] = useState([]);
  const [inputVic, setInputVic] = useState("inline");
  const [notification, setNotification] = useState({ success: "", err: ""});
  const {success, err} = notification;

  const handleChange = (e) => {
    e.preventDefault();
    const { name, value } = e.target
    setData({ ...data, [name]: value })
  };
  const handleVariantChange = (e) => {
    e.preventDefault();
    const { name, value } = e.target
    setVnt({ ...vnt, [name]: value })
  };
  const handleImageChange = async (e) => {
    try {
      const assets = e.target.files
      const files = Array.from(assets)
      console.log("ikut terender")
      let formdata = new FormData()
      files.forEach((file) => {
        return formdata.append("file", file)
      })
      const res = await axios.post("/api/image/uploads", formdata, {
        headers: {
          "content-type": "multipart/form-data",
          Authorization: TOKEN,
        },
      });
      setSrc(res.data.src)
      setInputVic("none")
    } catch (err) {
      console.log(err);
    }
  };
  const handleVariantSubmit = (e) => {
    e.preventDefault();
    setVntBucket([...vntBucket, vnt.variant])
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        "/api/assets/products",
        { ...data },
        { headers: { Authorization: TOKEN } }
      );
      setNotification({success : "product upload success"})
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <>
      <Navbar />
      
      <div className="create__product">
        <div className="create__product__wrapper">
          <h2>
            Welcome <span>to Honshu</span>
          </h2>
          <h3>create product form</h3>

          <form onSubmit={handleSubmit}>
            <div className="string">
              <div className="title">
                <label htmlFor="title">title*</label>
                <input
                  onChange={handleChange}
                  type="text"
                  name="title"
                  id="title"
                  value={data.title}
                />
              </div>
              <div className="price">
                <label htmlFor="price">price*</label>
                <input
                  onChange={handleChange}
                  type="number"
                  name="price"
                  id="price"
                  value={data.price}
                />
              </div>
              <div className="subtitle">
                <label htmlFor="subtitle">subtitle*</label>
                <input
                  onChange={handleChange}
                  type="text"
                  name="subtitle"
                  id="subtitle"
                  value={data.subtitle}
                />
              </div>
              <div className="description">
                <label htmlFor="description">description*</label>
                <textarea
                  rows="20"
                  onChange={handleChange}
                  type="text"
                  name="description"
                  id="description"
                  value={data.description}
                />
              </div>
              <div className="category">
                <label htmlFor="category">category*</label>
                <select
                  name="category"
                  value={data.category}
                  onChange={handleChange}
                >
                  {CATEGORY.map((element) => (
                    <option value={element.name} key={element._id}>
                      {element.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="variant">
              <label htmlFor="category">variant*</label>
              <div>
                {vntBucket &&
                  vntBucket.map((variant) => {
                    return (
                      <div key={uuidv4()}>{variant}</div>
                    );
                  })}
                <input
                  onChange={handleVariantChange}
                  name="variant"
                  value={vnt.variant}
                  id="variant"
                  type="text"
                  autoComplete="true"
                  style={{ textTransform: "uppercase" }}
                  placeholder="type please!"
                  
                />
                <button onClick={handleVariantSubmit}><img src={variantadd} alt="" /></button>
              </div>
            </div>
            <div className="images">
              <label htmlFor="file__up">product images*</label>
              <div className="images__wrapper">
                {src &&
                  src.map((j) => {
                    return (
                    
                        <img
                          src={j}
                          alt=""
                          key={uuidv4()}
                          width={100}
                          height={100}
                          style={{
                            objectFit: "cover",
                          }}
                        />
                      
                    )
                  })}
                

                <span>
                  <img
                    className="icon__upload"
                    src={imageadd}
                    alt="icon__upload"
                    style={{ display: inputVic }}
                    width="80px"
                  />
                  <input
                    onChange={handleImageChange}
                    id="file__up"
                    type="file"
                    style={{ display: inputVic }}
                    multiple
                  />
                </span>
              </div>
            </div>
            <button className="regular" type="submit">
              Add new product
            </button>
          </form>
        </div>
      </div>

      {err && 
      <NotificationErr errMsg={err} locUrl={"/create_product"} />
      }
      {success &&  <NotificationSucces successMsg={success} locUrl={"/create_product"} /> && setData({...data, err: ""})}
    </>
  );
};

export default CreateProduct;



