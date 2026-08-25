const Users = require("../model/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const sendEmail = require("./sendEmail");

const userCtrl = {
  signUp: async (req, res) => {
    try {
      const { name, email, password } = req.body;

      if (!name || !email || !password)
        return res.status(400).json({ msg: "Please fill all in Fields" });

      if (!validMail(email))
        return res.status(400).json({ msg: "Invalid Email!" });

      const user = await Users.findOne({ email });

      if (user)
        return res.status(400).json({ msg: "The email already exists." });

      if (!validPass(password))
        return res.status(400).json({ msg: "Invalid Password!" }); 

      const passHash = await bcrypt.hash(password, 12);

      const newUser = {
        name,
        email,
        password: passHash,
      };

      const activation_token = createActivationToken(newUser);

      const url = `${process.env.CLIENT_URL}/api/user/activate/${activation_token}`;
      sendEmail(email, url, "verify your email");

      return res
        .status(200)
        .json({ msg: "Registration success! check your current email" });
    } catch (err) {
      return res.status(500).json({ msg: err.message });
    }
  },
  activateEmail: async (req, res) => {
    try {
      const { activation_token } = req.body;
      const user = jwt.verify(
        activation_token,
        process.env.ACTIVATION_TOKEN_SECRET
      );

      const { name, email, password } = user;

      const check = await Users.findOne({ email });
      if (check)
        return res.status(400).json({ msg: "this email already exists" });

      const newUser = new Users({
        name,
        email,
        password,
      });
      await newUser.save();

      return res.status(200).json({ msg: "account has been activated " });
    } catch (err) {
      return res.status(500).json({ msg: err.message });
    }
  },
  signIn: async (req, res) => {
    try {
      const { email, password } = req.body;

      if (!email || !password)
        return res.status(400).json({ msg: "Please fill all in fields" });

      const user = await Users.findOne({ email });
      if (!user)
        return res.status(400).json({ msg: "This email does not exist." });

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch)
        return res.status(400).json({ msg: "Password is incorrect." });

      const refresh_token = createRefreshToken({ id: user._id });
      res.cookie("refreshtoken", refresh_token, {
        httpOnly: true,
        path: "/api/user/refresh_token",
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      });

      return res.status(200).json({ msg: "login success!" });
    } catch (err) {
      return res.status(500).json({ msg: err.message });
    }
  },
  getAccessToken: async (req, res) => {
    try {
      const rf_token = req.cookies.refreshtoken;
      if (!rf_token) return res.status(400).json({ msg: "Please Login!" });

      jwt.verify(rf_token, process.env.REFRESH_TOKEN_SECRET, (err, user) => {
        if (err) return res.status(400).json({ msg: "Please Login!" });
        const access_token = createAccessToken({ id: user.id });
        return res.status(200).json({ access_token });
      });
    } catch (err) {
      return res.status(500).json({ msg: err.message });
    }
  },
  forgotPassword: async (req, res) => {
    try {
      const { email } = req.body;
      const user = await Users.findOne({ email });
      if (!validMail(email))
        return res.status(400).json({ msg: "Invalid Email!" });
      if (!user)
        return res.status(400).json({ msg: "this email does not exists" });

      const access_token = createAccessToken({ id: user._id });
      const url = `${process.env.CLIENT_URL}/api/user/reset_password/${access_token}`;
      sendEmail(email, url, "reset your password");

      return res.status(200).json({ msg: "Please Check your email!" });
    } catch (err) {
      return res.status(500).json({ msg: err.message });
    }
  },
  resetPassword: async (req, res) => {
    try {
      const { password } = req.body;

      if (!validPass(password))
        return res.status(400).json({ msg: "Invalid Password!" }); 

      const passHash = await bcrypt.hash(password, 12);

      await Users.findOneAndUpdate(
        { _id: req.user.id },
        {
          password: passHash,
        }
      );

      return res.status(200).json({ msg: "password updated!" });
    } catch (err) {
      return res.status(500).json({ msg: err.message });
    }
  },
  information: async (req, res) => {
    try {
      const user = await Users.findById(req.user.id).select("-password");

      return res.status(200).json(user);
    } catch (err) {
      return res.status(500).json({ msg: err.message });
    }
  },
  getUsersAllInfor: async (req, res) => {
    try {
      const user = await Users.find().select("-password");

      return res.status(200).json(user);
    } catch (err) {
      return res.status(500).json({ msg: err.message });
    }
  },
  signOut: async (req, res) => {
    try {
      res.clearCookie("refreshtoken", {
        path: "/api/user/refresh_token",
      });

      return res.status(200).json({ msg: "you are just logout!" });
    } catch (err) {
      return res.status(500).json({ msg: err.message });
    }
  },
  updateUser: async (req, res) => {
    try {
      const { name, avatar } = req.body;

      await Users.findOneAndUpdate(
        { _id: req.user.id },
        {
          name,
        }
      );

      return res.status(200).json({ msg: "Updated Success!" });
    } catch (err) {
      return res.status(500).json({ msg: err.message });
    }
  },
  updateRole: async (req, res) => {
    try {
      const { role } = req.body;
      await Users.findOneAndUpdate(
        { _id: req.params.id },
        {
          role,
        }
      );

      return res.status(200).json({ msg: "User role Updated Success!" });
    } catch (err) {
      return res.status(500).json({ msg: err.message });
    }
  },
  deleteUser: async (req, res) => {
    try {
      await Users.findOneAndDelete({ _id: req.params.id });

      return res.status(200).json({ msg: "user success deleted" });
    } catch (err) {
      return res.status(500).json({ msg: err.message });
    }
  },
  addCart: async (req, res) => {
    try {
      const user = await Users.findById(req.user.id);
      if(!user) return res.status(400).json({ msg: "User does not exist" });

      await Users.findOneAndUpdate({_id : req.user.id}, {
        cart : req.cart.body
      })

      return res.status(200).json({ msg: user });
    } catch (err) {
      return res.status(500).json({ msg: err.message });
    }
  },
  history: async (req, res) => {
    try {
      return res.status(200).json({ msg: "test history controller" });
    } catch (err) {
      return res.status(500).json({ msg: err.message });
    }
  }
};

const validMail = (mail) => {
  const re =
    /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  return re.test(mail);
}
const validPass = (pass) => {
  const re =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[#$@!%&*?])[A-Za-z\d#$@!%&*?]{8,30}$/;
  return re.test(pass);
}
const createActivationToken = (payload) => {
  return jwt.sign(payload, process.env.ACTIVATION_TOKEN_SECRET, {
    expiresIn: "5m",
  });
};
const createAccessToken = (payload) => {
  return jwt.sign(payload, process.env.ACCESS_TOKEN_SECRET, {
    expiresIn: "15m",
  });
};
const createRefreshToken = (payload) => {
  return jwt.sign(payload, process.env.REFRESH_TOKEN_SECRET, {
    expiresIn: "7d",
  });
};

module.exports = userCtrl;
