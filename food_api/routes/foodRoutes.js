const express = require('express');
const router = express.Router();
const Food = require('../models/food');

// GET all foods
router.get('/', async (req, res) => {
  const foods = await Food.find();
  res.json(foods);
});

// POST new food
// Thêm thực phẩm
router.post('/', async (req, res) => {
  try {
    const newFood = new Food(req.body);
    await newFood.save();
    res.status(201).json(newFood);
  } catch (err) {
    res.status(500).json({ message: 'Lỗi khi thêm thực phẩm', error: err.message });
  }
});

// PUT update food
router.put('/:id', async (req, res) => {
  const updated = await Food.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

// DELETE food
router.delete('/:id', async (req, res) => {
  await Food.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

module.exports = router;
