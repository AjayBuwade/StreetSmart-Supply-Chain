const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const {
  searchListings,
  getMyListings,
  createListing,
  updateListing,
  deleteListing,
} = require("../controllers/listingController");

router.get("/", searchListings);

// "/mine" must come BEFORE "/:id" — otherwise Express treats "mine" as an :id value.
router.get("/mine", protect, getMyListings);

router.post("/", protect, createListing);
router.patch("/:id", protect, updateListing);
router.delete("/:id", protect, deleteListing);

module.exports = router;