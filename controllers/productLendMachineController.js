import express from 'express'
import asyncHandler from 'express-async-handler'

import ProductLendMachines from './../models/productLendMachineModel.js';

// @desc    Fetch all lending Machines
// @route   GET /lendMachines
// @access  public
const getLendMachnines = asyncHandler(async(req, res) => {
    const productLendMachines = await ProductLendMachines.find({})
    res.json(productLendMachines);
})

// @desc    Fetch machine by id
// @route   GET /lendMachines/:id
// @access  public
const getLendMachnineById = asyncHandler(async(req, res) => {
    const productLendMachine = await ProductLendMachines.findById(req.params.id);

    if(productLendMachine) {
        res.json(productLendMachine);
    } else {
        res.status(404)
        throw new Error('Machine not found')
    }
})

// @desc    Delete machine by id
// @route   DELETE /lendMachines/:id
// @access  private/admin
const deleteLendMachnine = asyncHandler(async(req, res) => {
    const lendMachine = await ProductLendMachines.findById(req.params.id);

    if(lendMachine) {
        await lendMachine.remove()
        res.json({ message: 'Machine removed' });
    } else {
        res.status(404)
        throw new Error('Machine not found')
    }
})

// @desc    Create Lend Machine
// @route   POST /lendMachines/
// @access  private/ Admin
// @desc    Create Lend Machine
// @route   POST /lendMachines/
// @access  private/ Admin
const createLendMachine = asyncHandler(async (req, res) => {
    const { name, user, image, description, target_plant, price, quantity, machine_power } = req.body;

const updateFields = {
  name,
  user,
  image,
  description,
  target_plant,
  price,
  quantity,
  machine_power
};

const lendMachine = await ProductLendMachines.findById(req.params.id);

if (lendMachine) {
  // update only the fields that were provided in the request body
  Object.assign(lendMachine, updateFields);

  const updatedMachine = await lendMachine.save();
  res.status(200).json(updatedMachine);
} else {
  res.status(404);
  throw new Error('Product not found');
}

});


// @desc    Update Lend Machine
// @route   PUT /lendMachines/:id
// @access  private/ Admin
const updateLendMachine = asyncHandler(async (req, res) => {
    const { name, user, image, description, target_plant, price, quantity, machine_power } = req.body

const updateLendMachine = await ProductLendMachines.findById(req.params.id)

if (updateLendMachine) {

    updateLendMachine.name = name
    updateLendMachine.user = user
    updateLendMachine.image = image
    updateLendMachine.description = description
    updateLendMachine.target_plant = target_plant
    updateLendMachine.price = price
    updateLendMachine.quantity = quantity
    updateLendMachine.machine_power = machine_power

    const updatedMachine = await updateLendMachine.save()
    res.status(201).json(updatedMachine)
} else {
    res.status(401)
    throw new Error('Product not found')
}

})

export { 
    getLendMachnines, 
    getLendMachnineById, 
    deleteLendMachnine,
    createLendMachine,
    updateLendMachine
}
