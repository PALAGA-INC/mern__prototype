'use strict';
const mongoose = require('mongoose')

module.exports = () => {
   mongoose.connect(process.env.DB_CONNECTION_STRING, {
      useCreateIndex: true,
      useFindAndModify: false,
      useNewUrlParser: true,
      useUnifiedTopology: true
   }).then(() => console.log('connected to mongodb')
   )
}