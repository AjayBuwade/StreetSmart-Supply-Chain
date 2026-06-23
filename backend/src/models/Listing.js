const mongoose = require("mongoose");

const listingSchema = new mongoose.Schema(
  {
    supplierId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // points to the User who created this listing
      required: true,
    },
    itemName: {
      type: String,
      required: true,
      trim: true,
    },
    pricePerUnit: {
      type: Number,
      required: true,
      min: 0, // a price can't be negative
    },
    unit: {
      type: String,
      enum: ["kg", "litre", "dozen", "packet"],
      required: true,
    },
    quantityAvailable: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
    area: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);
listingSchema.index({ itemName: 1, area: 1 });

module.exports = mongoose.model("Listing", listingSchema);