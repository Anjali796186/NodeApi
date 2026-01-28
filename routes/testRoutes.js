const express = require("express");
const { testUserControlller } = require("../controller/testController");

//routes object
const router = express.Router();

//routes.Get | Post | Update | Delete
router.get("/test-user", testUserControlller);

//export
module.exports = router;
