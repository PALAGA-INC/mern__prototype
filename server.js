require("dotenv").config();
const express = require("express");
const https = require("https");
const path = require("path");
const fs = require("fs");

const mongoose = require("mongoose");
const cors = require("cors");
const fileUpload = require("express-fileupload");
const cookieParser = require("cookie-parser");

require("./database")();

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(cors());
app.use(
  fileUpload({git 
    useTempFiles: false,
  })
);

// route

app.use("/api/image", require("./assets/routes/imageRoute"));
app.use("/api/user", require("./assets/routes/userRoute"));
app.use("/api/product", require("./assets/routes/categoryRoute"));
app.use("/api/assets", require("./assets/routes/productRoute"));
app.use("/payment/va", require("./assets/routes/paymentRoute"));
app.use("/api/gridfs", require("./assets/routes/GridFSRoute"));

// // connect to mongodb you must to sign as mongodb admin on atlas
// const URI = process.env.DB_CONNECTION_STRING

// mongoose.connect(URI, {
//    useCreateIndex: true,
//    useFindAndModify: false,
//    useNewUrlParser: true,
//    useUnifiedTopology: true
// }, err =>{
//    if(err) throw err;
//    console.log('Connected to MongoDB')
// })

// sslserver
const sslServer = https.createServer(
  {
    key: fs.readFileSync(path.join(__dirname, "cert", "key.pem")),
    cert: fs.readFileSync(path.join(__dirname, "cert", "cert.pem")),
  },
  app
);

// listens
const PORT = process.env.PORT || 3443;
sslServer.listen(PORT, () =>
  console.log(`secure server running on port ${PORT}`)
);
