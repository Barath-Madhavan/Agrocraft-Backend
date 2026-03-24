import asyncHandler from 'express-async-handler';
import mongoose from 'mongoose';
import ConsumerProducts from '../models/consumerProductModel.js';


// @desc    Fetch all consumer products
// @route   GET /consumer
// @access  Public
const getConsumerProducts = asyncHandler(async (req, res) => {
  const consumerProducts = await ConsumerProducts.find({});
  res.json(consumerProducts);
});

// @desc    Fetch single consumer product by ID
// @route   GET /consumer/:id
// @access  Public
const getConsumerProductById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    res.status(400);
    throw new Error('Invalid product ID');
  }

  const consumerProduct = await ConsumerProducts.findById(id);

  if (consumerProduct) {
    res.json(consumerProduct);
  } else {
    res.status(404);
    throw new Error('Consumer product not found');
  }
});

// @desc    Delete consumer product by ID
// @route   DELETE /consumer/:id
// @access  Private/Admin
const deleteConsumerProduct = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    res.status(400);
    throw new Error('Invalid product ID');
  }

  const consumerProduct = await ConsumerProducts.findById(id);

  if (consumerProduct) {
    await consumerProduct.remove();
    res.json({ message: 'Consumer product removed' });
  } else {
    res.status(404);
    throw new Error('Consumer product not found');
  }
});

// @desc    Create Consumer product
// @route   POST /consumer/
// @access  Private/Admin
const createConsumerProduct = asyncHandler(async (req, res) => {
  const consumerProduct = new ConsumerProducts({
    prod_name: 'Sample name',
    user: req.user._id,
    seller_name: 'Sample seller',
    image: '/images/consumer/mogra_rice.jpg',
    price: 0,
    prod_size: '0kg',
    quantity: 0,
    avalaible_location: 'Sample location',
  });

  const createdConsumerProduct = await consumerProduct.save();
  res.status(201).json(createdConsumerProduct);
});

// @desc    Update consumer product by ID
// @route   PUT /consumer/:id
// @access  Private/Admin
const updateConsumerProduct = asyncHandler(async (req, res) => {
  const { prod_name, price, image, seller_name, prod_size, quantity, avalaible_location } = req.body;
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    res.status(400);
    throw new Error('Invalid product ID');
  }

  const consumerProduct = await ConsumerProducts.findById(id);

  if (consumerProduct) {
    consumerProduct.prod_name = prod_name;
    consumerProduct.price = price;
    consumerProduct.image = image;
    consumerProduct.seller_name = seller_name;
    consumerProduct.quantity = quantity;
    consumerProduct.prod_size = prod_size;
    consumerProduct.avalaible_location = avalaible_location;

    const updatedConsumerProduct = await consumerProduct.save();
    res.json(updatedConsumerProduct);
  } else {
    res.status(404);
    throw new Error('Consumer product not found');
  }
});

export { getConsumerProducts, getConsumerProductById, deleteConsumerProduct, createConsumerProduct, updateConsumerProduct };