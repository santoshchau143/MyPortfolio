const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const mongoose = require("mongoose");

const bcrypt = require("bcryptjs");
require("dotenv").config();

const Admin = require("./models/Admin");

mongoose.connect(process.env.MONGO_URI)
.then(async ()=>{

    const password = await bcrypt.hash("123456",10);

    await Admin.create({

        email:"sc11012538@gmail.com",

        password:password

    });

    console.log("Admin Created");

    process.exit();

});