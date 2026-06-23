// backend/src/controllers/listingController.js
//
// WHY THIS FILE EXISTS:
// Holds the logic for everything listing-related: vendors searching/filtering
// listings, and suppliers creating/editing/deleting their own.

const Listing = require("../models/Listing");

async function searchListings(req, res) {
  try {
    const { item, area } = req.query;

    const query = {};
    if (item) {
      query.itemName = { $regex: item, $options: "i" };
    }
    if (area) {
      query.area = { $regex: area, $options: "i" };
    }

    const listings = await Listing.find(query)
      .populate("supplierId", "name")
      .sort({ pricePerUnit: 1 });

    res.status(200).json(listings);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
}

async function getMyListings(req, res) {
  try {
    const listings = await Listing.find({ supplierId: req.user._id }).sort({
      updatedAt: -1,
    });
    res.status(200).json(listings);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
}

async function createListing(req, res) {
  try {
    if (req.user.role !== "supplier") {
      return res.status(403).json({ message: "Only suppliers can create listings" });
    }

    const { itemName, pricePerUnit, unit, quantityAvailable, area } = req.body;

    if (!itemName || !pricePerUnit || !unit || quantityAvailable == null || !area) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const listing = await Listing.create({
      supplierId: req.user._id,
      itemName,
      pricePerUnit,
      unit,
      quantityAvailable,
      area,
    });

    res.status(201).json(listing);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
}

async function updateListing(req, res) {
  try {
    const listing = await Listing.findById(req.params.id);

    if (!listing) {
      return res.status(404).json({ message: "Listing not found" });
    }

    if (listing.supplierId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to edit this listing" });
    }

    Object.assign(listing, req.body);
    await listing.save();

    res.status(200).json(listing);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
}

async function deleteListing(req, res) {
  try {
    const listing = await Listing.findById(req.params.id);

    if (!listing) {
      return res.status(404).json({ message: "Listing not found" });
    }

    if (listing.supplierId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to delete this listing" });
    }

    await listing.deleteOne();

    res.status(200).json({ message: "Listing deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
}

module.exports = {
  searchListings,
  getMyListings,
  createListing,
  updateListing,
  deleteListing,
};