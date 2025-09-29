const Child = require("../models/Child");

exports.addChild = async (req, res) => {
  try {
    const child = await Child.create({ ...req.body, parentId: req.user.id });
    res.json(child);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getChildren = async (req, res) => {
  try {
    const children = await Child.find({ parentId: req.user.id });
    res.json(children);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateChild = async (req, res) => {
  try {
    const child = await Child.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(child);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteChild = async (req, res) => {
  try {
    await Child.findByIdAndDelete(req.params.id);
    res.json({ message: "Child profile deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
