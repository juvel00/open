// const express = require('express');
// const userRouter = require("./user");
// const accountRouter = require("./account");

// const router = express.Router();

// router.use("/user", userRouter); //all request to /user goes to user.js
// router.use("/account", accountRouter);//all request to /account goes to account.js

// module.exports = router;

// backend/user/index.js
const express = require('express');
const userRouter = require("./user");
const accountRouter = require("./account");

const router = express.Router();

router.use("/user", userRouter);
router.use("/account", accountRouter);

module.exports = router;