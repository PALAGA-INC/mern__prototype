import { useContext, useEffect } from "react";
import { GlobalState } from "../GlobalState";
import { Switch, Route, BrowserRouter } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Signup from "./pages/Signup";
import ActivationEmail from "./utility/ActivationEmail";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import CreateProduct from "./pages/CreateProduct"
import NotFound from "./pages/NotFound";
import Cases from "./pages/Cases";
import ImageCases from "./pages/ImageCases";


const Routes = () => {
  const STATE = useContext(GlobalState)
  console.log(STATE);


  //  umtuk mulai masuk user harus memiliki token 
  // 

  return (
    <div>
      <BrowserRouter>
        <Switch>
          <Route path="/" exact component={Home} />
          <Route path="/login" exact component={Login} />
          <Route path="/signup" exact component={Signup} />
          <Route path="/profile" exact component={TOKEN ? Profile : NotFound} />
          <Route path="/create_product" exact component={ImageCases : NotFound} />
          <Route path="/forgot_password" exact component={TOKEN ? ForgotPassword : NotFound} />
          <Route path="/api/user/reset_password/:token" exact component={TOKEN ? ResetPassword : NotFound} />
          <Route path="/api/user/activate/:activation_token" exact component={ActivationEmail} />
        </Switch>
      </BrowserRouter>
    </div>
  );
};

export default Routes;
