import React from "react";
import { Link } from "react-router-dom";
import sneaker from "../assets/image/sneaker.png";
import jacket from "../assets/image/jacket.png";
import shirt from "../assets/image/shirt.png";
import watch from "../assets/image/watch.png";

import secure from "../assets/icon/secure.svg";
import feedback from "../assets/icon/feedback.svg";

const Banner = () => {
  return (
    <>
      <div className="banner">
        <div className="banner__wrapper">
          <div className="sneaker__wrapper">
            <div className="sneaker__bg"></div>
            <div className="sneaker__image">
              <img src={sneaker} alt="sneaker" width={"100%"} />
            </div>
            <div className="sneaker__message">
              <p>MEN’S SHOE</p>
              <h2>
                <span>Comfortable </span>Original Cotton Sneaker
              </h2>
              <h6>
                including several well-known brands such as Nike, Converse, Vans
                and New Balance
              </h6>
              <Link to="/shop">Shop Now</Link>
            </div>
          </div>

          <div className="jacket__wrapper">
            <div className="jacket__bg"></div>
            <div className="jacket__image">
              <img src={jacket} alt="jacket" width={"100%"} />
            </div>
            <div className="jacket__message">
              <p>JACKETS</p>
              <h2>
                <span>Minimalist </span>Genuine Cotton Jacket
              </h2>
              <h6>
                including several well-known brands such as Levi’s , Uniqlo,
                Eiger, Cardinal Jeans dan Zara
              </h6>
              <Link to="/shop">Shop Now</Link>
            </div>
          </div>

          <div className="shirt__wrapper">
            <div className="shirt__bg"></div>
            <div className="shirt__image">
              <img src={shirt} alt="shirt" width={"100%"} />
            </div>
            <div className="shirt__message">
              <p>MEN’S SHIRT</p>
              <h2>
                <span>Stylish </span>Genuine Comfy T-shirts
              </h2>
              <h6>
                To show our appreciation for the fashion world, we provide some
                of our original custom t-shirts
              </h6>
              <Link to="/shop">Shop Now</Link>
            </div>
          </div>
        </div>

        <div className="extra__banner">
          <div className="secure">
            <img src={secure} alt="" width={50} />
            <h3>Secure Payment</h3>
            <h4>100% secured payment and privacy</h4>
          </div>
          <div className="feedback">
            <img src={feedback} alt="" width={55} />
            <h3>Great Feedback</h3>
            <h4>100% secured payment and privacy</h4>
          </div>
          <div className="offer">
            <div className="offer__message">
              <p>SPECIAL OFFER TODAY</p>
              <h2>$ 250.000 off Over </h2>
              <h2 id="marked">$ 350.000</h2>
              <span>
                To show our appreciation for the fashion world, we provide some
                of our original custom t-shirts
              </span>
            </div>
            <div className="offer__image">
              <img src={watch} alt="watch" width={"100%"} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Banner;
