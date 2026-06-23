
const Order = require("../models/Order");
const Listing = require("../models/Listing");

// POST /api/orders
// Vendor places an order against a specific listing.
async function placeOrder(req, res) {
  try {
    if (req.user.role !== "vendor") {
      return res.status(403).json({ message: "Only vendors can place orders" });
    }

    const { listingId, quantity } = req.body;

    if (!listingId || !quantity || quantity < 1) {
      return res.status(400).json({ message: "Listing and a valid quantity are required" });
    }

    const listing = await Listing.findById(listingId);
    if (!listing) {
      return res.status(404).json({ message: "Listing not found" });
    }

    if (listing.quantityAvailable < quantity) {
      return res.status(400).json({
        message: `Only ${listing.quantityAvailable} ${listing.unit} available`,
      });
    }

    // Snapshot the price NOW, before anything can change it.
    const order = await Order.create({
      vendorId: req.user._id,
      supplierId: listing.supplierId,
      listingId: listing._id,
      quantity,
      priceAtOrder: listing.pricePerUnit,
      status: "placed",
    });

    // Reduce available stock — keeps the listing's numbers accurate for
    // the next vendor who searches for this item.
    listing.quantityAvailable -= quantity;
    await listing.save();

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
}


async function getMyOrders(req, res) {
  try {
    const filter =
      req.user.role === "vendor"
        ? { vendorId: req.user._id }
        : { supplierId: req.user._id };

    const orders = await Order.find(filter)
      .populate("listingId", "itemName unit")
      .populate(req.user.role === "vendor" ? "supplierId" : "vendorId", "name")
      .sort({ createdAt: -1 });

    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
}

// PATCH /api/orders/:id/status
// Supplier updates an order's status (confirmed, fulfilled, cancelled).
async function updateOrderStatus(req, res) {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    if (order.supplierId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to update this order" });
    }

    const { status } = req.body;
    const allowedStatuses = ["confirmed", "fulfilled", "cancelled"];
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    order.status = status;
    await order.save();

    res.status(200).json(order);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
}

module.exports = { placeOrder, getMyOrders, updateOrderStatus };