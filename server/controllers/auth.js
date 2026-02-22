const prisma = require("../config/prisma");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { token } = require("morgan");

exports.register = async (req, res) => {
  //code
  try {
    const { email, password } = req.body;

    //step 1
    if (!email) {
      return res.status(400).json({ message: "Email is required !!!!!!" });
    }
    if (!password) {
      return res.status(400).json({ message: "Password is required !!!!!!" });
    }
    //step 2 check email in database
    const user = await prisma.user.findFirst({
      where: {
        email: email,
      },
    });
    if (user) {
      return res.status(400).json({ message: "Email Elready exits" });
    }

    //step3 hashpassword
    const hashpassword = await bcrypt.hash(password, 10);

    await prisma.user.create({
      data: {
        email: email,
        password: hashpassword,
      },
    });

    res.send("Hello Register In Controller");
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    //step 1 chack email user
    const user = await prisma.user.findFirst({
      where: {
        email: email,
      },
    });
    if (!user || !user.enabled) {
      return res.status(400).json({ message: "User not found or not Enabled" });
    }

    //step 2 chack password

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Password Invalid!!!" });
    }

    //step 3 Create Payload
    const payload = {
      id: user.id,
      email: user.email,
      role: user.role,
    };

    //step 4
    jwt.sign(
      payload,
      process.env.SECRET,
      {
        expiresIn: "1d",
      },
      (err, token) => {
        if (err) {
          return res.status(500).json({ message: "Server Error" });
        }
        res.json({ payload, token });
      }
    );
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};

exports.cerrentUser = async (req, res) => {
  try {
    //code
    const user = await prisma.user.findFirst({
      where:{ email: req.user.email},
      select:{
        id: true,
        email: true,
        name: true,
        role: true
      }
    })
    res.json(user);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};
