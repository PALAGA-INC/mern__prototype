import React, { createContext, useState, useEffect } from "react";
import axios from "axios";
export const GlobalState = createContext();

export const DataProvider = ({ children }) => {
  const [TOKEN, SETTOKEN] = useState(false);
  const [PRODUCTS, SETPRODUCTS] = useState([]);
  const [ISLOGGED, SETISLOGGED] = useState(false);
  const [ISADMIN, SETISADMIN] = useState(false);
  const [DATA, SETDATA] = useState([]);
  const [USERS, SETUSERS] = useState([]);
  const [CATEGORIES, SETCATEGORIES] = useState([]);

  //  TOKEN ======
  useEffect(() => {
    const firstLogin = localStorage.getItem("firstLogin");
    if (firstLogin) {
      const refreshToken = () => {
        console.log("TOKEN WAS CALL");
        axios.post("/api/user/refresh_token").then(response => {
          SETTOKEN(response.data.access_token)
        }).catch(error => {
          console.log(error);
        })
      };
      refreshToken();
    }
  }, []);
  
  // PRODUCTS ========
  useEffect(() => {
    if (true) {
      const getProducts = () => {
        console.log("PRODUCT WAS CALL");
        axios.get("/api/assets/products").then((response) => {
          SETPRODUCTS(response.data.products)
        }).catch((error) => console.log(error))
      };
      getProducts();
    }
  }, []);
  
  // USER =========
  useEffect(() => {
    if (TOKEN) {
      const fetchUser = () => {
        console.log("USER WAS CALL");
        axios.get("/api/user/information", {
          headers: { Authorization: TOKEN },
        }).then(response => {
          SETDATA(response.data)
          SETISLOGGED(true)
          response.data.role === 1 ? SETISADMIN(true) : SETISADMIN(false)
        }).catch(error => console.log(error));
      };
      fetchUser();
    }
  }, [TOKEN]);
  
  // USERS =========
  useEffect(() => {
    if (ISADMIN) {
      const fetchAlluser = () => {
        
        console.log("USERS WAS CALL");
        axios.get("/api/user/all_infor", {
          headers: { Authorization: TOKEN },
        }).then(response => {
          SETUSERS(response.data)
        }).catch(error => console.log(error))
      };
      fetchAlluser()
    }
  }, [ISADMIN, TOKEN]);

  // CATEGORY =========
  useEffect(() => {
    if (true) {
      const fetchCategory = () => {
        console.log("CATEGORY WAS CALL");
        axios.get("/api/product/category").then(response => {
          SETCATEGORIES(response.data.categories)
        }).catch(error => console.log(error));
      };
      fetchCategory()
    }
  }, []);

  const state = {
    TOKEN: [TOKEN, SETTOKEN],
    PRODUCTS: [PRODUCTS, SETPRODUCTS],
    ISLOGGED: [ISLOGGED, SETISLOGGED],
    ISADMIN: [ISADMIN, SETISADMIN],
    USER: [DATA, SETDATA],
    USERS: [USERS, SETUSERS], 
    CATEGORY: [CATEGORIES, SETCATEGORIES],
  };

  return <GlobalState.Provider value={state}>{children}</GlobalState.Provider>;
};


