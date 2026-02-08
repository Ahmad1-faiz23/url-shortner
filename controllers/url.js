const { nanoid } = require("nanoid");
const URL = require("../models/url");

// ✅ CREATE SHORT URL
async function generateNewShortURL(req, res) {
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({ error: "URL is required" });
  }

  const shortID = nanoid(8);

  await URL.create({
    shortID,
    redirectURL: url,
    visitHistory: [],
  });

  return res.status(201).json({ id: shortID });
}

// ✅ REDIRECT SHORT URL + VISIT TRACK
async function handleRedirect(req, res) {
  const shortId = req.params.shortId;

  const entry = await URL.findOneAndUpdate(
    { shortID: shortId },
    {
      $push: {
        visitHistory: { timestamp: Date.now() },
      },
    },
    { new: true }
  );

  if (!entry) {
    return res.status(404).json({ error: "Short URL not found" });
  }

  res.redirect(entry.redirectURL);
}

module.exports = {
  generateNewShortURL,
  handleRedirect,
};
