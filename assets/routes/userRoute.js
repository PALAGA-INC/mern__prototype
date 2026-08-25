const router = require("express").Router();
const auth = require("../middlewares/auth");
const authAdmin = require("../middlewares/authAdmin");

const {
  signUp,
  activateEmail,
  signIn,
  getAccessToken,
  forgotPassword,
  resetPassword,
  information,
  getUsersAllInfor,
  signOut,
  updateUser,
  updateRole,
  deleteUser,
  addCart,
} = require("../controllers/userCtrl");

router.post("/signup", signUp);
router.post("/activation", activateEmail);
router.post("/login", signIn);
router.post("/refresh_token", getAccessToken);
router.post("/forgot_password",forgotPassword);
router.post("/reset_password", auth, resetPassword);

router.get("/information", auth, information);
router.get("/all_infor", auth, authAdmin, getUsersAllInfor);
router.get("/logout", signOut);
router.get("/history");

router.patch("/update_user", auth, updateUser);
router.patch("/update_role/:id", auth, authAdmin, updateRole);
router.patch("/add_cart", auth, addCart);

router.delete("/delete_user/:id", auth, authAdmin, deleteUser);


module.exports = router;
