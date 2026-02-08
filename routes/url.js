const express = require("express");
const router = express.Router();

const {
  generateNewShortURL,
  handleRedirect,
} = require("../controllers/url");

router.post("/", generateNewShortURL);
router.get("/:shortId", handleRedirect);

module.exports = router;
