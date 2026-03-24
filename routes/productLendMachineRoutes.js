import express from 'express'
import asyncHandler from 'express-async-handler'
import ProductLendMachines from '../models/productLendMachineModel.js'

const router = express.Router()

// @desc    Fetch all lending Machines
// @route   GET /lendMachines
// @access  Public
router.get('/', asyncHandler(async (req, res) => {
  const lendMachines = await ProductLendMachines.find({})
  res.json(lendMachines)
}))

// @desc    Fetch machine by id
// @route   GET /lendMachines/:id
// @access  Public
router.get('/:id', asyncHandler(async (req, res) => {
  const lendMachine = await ProductLendMachines.findById(req.params.id)

  if (lendMachine) {
    res.json(lendMachine)
  } else {
    res.status(404)
    throw new Error('Machine not found')
  }
}))

// @desc    Create Lend Machine
// @route   POST /lendMachines
// @access  Private/Admin
router.post('/', asyncHandler(async (req, res) => {
  const { name, price, image, description, target_plant, quantity, machine_power } = req.body

  const lendMachine = new ProductLendMachines({
    name,
    user: req.user._id,
    image,
    description,
    target_plant,
    price,
    quantity,
    machine_power,
  })

  const createdLendMachine = await lendMachine.save()
  res.status(201).json(createdLendMachine)
}))

// @desc    Update Lend Machine
// @route   PUT /lendMachines/:id
// @access  Private/Admin
router.put('/:id', asyncHandler(async (req, res) => {
  const { name, price, image, description, target_plant, quantity, machine_power } = req.body

  const lendMachine = await ProductLendMachines.findById(req.params.id)

  if (lendMachine) {
    lendMachine.name = name
    lendMachine.price = price
    lendMachine.image = image
    lendMachine.description = description
    lendMachine.target_plant = target_plant
    lendMachine.quantity = quantity
    lendMachine.machine_power = machine_power

    const updatedLendMachine = await lendMachine.save()

    res.json(updatedLendMachine)
  } else {
    res.status(404)
    throw new Error('Machine not found')
  }
}))

// @desc    Delete Lend Machine
// @route   DELETE /lendMachines/:id
// @access  Private/Admin
router.delete('/:id', asyncHandler(async (req, res) => {
  const lendMachine = await ProductLendMachines.findById(req.params.id)

  if (lendMachine) {
    await lendMachine.remove()
    res.json({ message: 'Machine removed' })
  } else {
    res.status(404)
    throw new Error('Machine not found')
  }
}))

export default router
