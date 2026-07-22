const express = require("express"); //bring express here
const router = express.Router(); //create a router
const User = require("../models/User"); //bring user model
const { body, validationResult } = require("express-validator");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt"); //encryption
const jwtSecret = process.env.JWT_SECRET;

//sign up...................................................................................

router.post(
  "/createuser",
  [
    body("email", "Invalid email").isEmail(),
    body("password", "Password must be at least 5 characters").isLength({ min: 5 }),
    body("name", "Name must be at least 5 characters").isLength({ min: 5 }),
    body("location", "Location cannot be empty").notEmpty(),
  ],
  async (req, res) => {

    // Validate request
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {

      // Check if email already exists
      const existingUser = await User.findOne({
        email: req.body.email,
      });

      if (existingUser) {
        return res.status(409).json({
          success: false,
          errors: "Email already registered",
        });
      }

      // Hash password
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(req.body.password, salt);

      // Create user
      await User.create({
        name: req.body.name,
        email: req.body.email,
        password: hashedPassword,
        location: req.body.location,
      });

      return res.json({
        success: true,
      });

    } catch (error) {
      console.error(error);
      return res.status(500).json({
        success: false,
      });
    }
  }
);
// Login....................................................................................

router.post(
  "/loginuser",

  // Validation rules
  [
    body("email", "Invalid email").isEmail(),
    body("password", "Password must be at least 5 characters").isLength({
      min: 5,
    }),
  ],

  async (req, res) => {
    // Check if validation failed
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        errors: errors.array(),
      });
    }

    // Get email from request body
    let email = req.body.email;

    try {
      // Find user by email
      let userData = await User.findOne({ email });

      // If user does not exist
      if (!userData) {
        return res.status(400).json({
          errors: "Try login with correct credentials",
        });
      }

      const isPasswordValid = await bcrypt.compare(
        req.body.password,
        userData.password,
      );
      // Check password
      if (!isPasswordValid) {
        return res.status(401).json({
          errors: "Try login with correct credentials",
        });
      }

      const data = {
        user: {
          id: userData.id,
        },
      };
      // Login successful
      const authToken = jwt.sign(data, jwtSecret);
      return res.json({ success: true, authToken });
    } catch (error) {
      console.log(error); 
      res.json({ success: false });
    }
  },
);
module.exports = router;
