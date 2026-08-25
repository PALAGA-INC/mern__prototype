import React, { useContext } from "react";
import Carousel from "react-grid-carousel";
import "../styles/CardCarousel.css";
import { GlobalState } from "../../GlobalState";

const CardCarousel = () => {
  const STATE = useContext(GlobalState);
  const PRODUCTS = STATE.PRODUCTS[0];

  return (<>
            <div className="carousel">
              <Carousel
                cols={4}
                rows={1}
                gap={21}
                responsiveLayout={[
                  {
                    breakpoint: 1200,
                    cols: 3,
                  },
                  {
                    breakpoint: 990,
                    cols: 2,
                  },
                  {
                    breakpoint: 425,
                    cols: 1,
                  },
                ]}
                loop
                mobileBreakpoint={670}
              >
                {PRODUCTS.map((product) => {
                  return (
                    <Carousel.Item key={product._id} >
                      <div className="card__wrapper" >
                        <div className="card">
                          <div className="inside__card">
                            <img src={""} alt="" />
                          </div>
                        </div>
                      </div>
                    </Carousel.Item>
                  );
                })}
              </Carousel>
            </div>
          </>
  );
};
export default CardCarousel;
