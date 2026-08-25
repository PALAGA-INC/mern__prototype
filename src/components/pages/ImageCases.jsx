import React, { useState, useContext, useRef, useMemo } from "react";
import { GlobalState } from "../../GlobalState";
import NotificationErr from "../utility/NotificationErr";
import NotificationSucces from "../utility/NotificationSuccess";
import axios from "axios";
import imageadd from "../assets/icon/imageadd.svg";
import { v4 } from "uuid";

const initState = {
  title: "",
  price: "",
  subtitle: "",
  description: "",
  category: "",
  success: "",
  err: "",
};

const ImageCases = () => {
  const STATE = useContext(GlobalState);
  const [CATEGORY] = STATE.CATEGORY;
  const [TOKEN] = STATE.TOKEN;
  
  const [src, setSrc] = useState([]);
  const [inputVic, setInputVic] = useState("inline");
  const [data, setData] = useState(initState);
  const { err, success } = data;

  
  
  // stings
  const handleStringChange = (e) => {
    e.preventDefault();
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  const stringMemo = useMemo(() => handleStringChange, [data]);
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        "/api/assets/products",
        { ...data},
        { headers: { Authorization: TOKEN } }
        );
        console.log("this was computed")
        setData({success: "new product uploaded !" })
      } catch (err) {
        err.response.data.msg && setData({...data, err: err.response.data.msg})
      }
    }
  const submitMemo = useMemo(() => handleSubmit, [data]);


  // images

  const handleImageChange = async (e) => {
    try {
      const assets = e.target.files;
      const files = Array.from(assets);

      let formdata = new FormData();
      files.forEach((file) => {
        return formdata.append("file", file);
      });
      const res = await axios.post("/api/image/uploads", formdata, {
        headers: {
          "content-type": "multipart/form-data",
          Authorization: TOKEN,
        },
      });
      setSrc(res.data.src);
      setInputVic("none");
    } catch (err) {
      err.response.data.msg && console.log(err.response.data.msg);
    }
  };
  const imageMemo = useMemo(() => handleImageChange, [src, inputVic]);

  return (      
    <>
      <div className="create__product">
        <div className="create__product__wrapper">
          <form onSubmit={submitMemo}>
            <div className="string">
              <div className="title">
                <label htmlFor="title">title*</label>
                <input
                  onChange={stringMemo}
                  type="text"
                  name="title"
                  id="title"
                  value={data.title}
                  />
              </div>
              <div className="price">
                <label htmlFor="price">price*</label>
                <input
                  onChange={stringMemo}
                  type="number"
                  name="price"
                  id="price"
                  value={data.price}
                  />
              </div>
              <div className="subtitle">
                <label htmlFor="subtitle">subtitle*</label>
                <input
                  onChange={stringMemo}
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
                  onChange={stringMemo}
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
                  onChange={stringMemo}
                  >
                  {CATEGORY.map((element) => (
                    <option value={element.name} key={element._id}>
                      {element.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="images">
              <label htmlFor="file__up">product images*</label>
              <div className="images__wrapper">
                {src &&
                  src.map((r) => {
                    return (
                      <img
                        src={r}
                        alt=""
                        key={v4()}
                        width={100}
                        height={100}
                        style={{ objectFit: "cover" }}
                      />
                    );
                  })}

                <span>
                  <img
                    className="icon__upload"
                    src={imageadd}
                    alt=""
                    style={{ display: inputVic }}
                  />
                  <input
                    onChange={imageMemo}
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
      {err && <NotificationErr errMsg={err} locUrl={"/create_product"} />}
      {success && <NotificationSucces successMsg={success} locUrl={"/create_product"} />}
      
    </>
  );
};

export default ImageCases;

// bucket.push(...files)
// bucket.map(file =>{
//   const generateUrl = async () => {
//     const buffer = Buffer.from(await new Response(file).arrayBuffer());
//     const dataUrl = `data:${file.type};base64,${buffer.toString("base64")}`;
//     setSrc([...src, dataUrl]);
//   }
//   return generateUrl()
// })
