const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    name: String,
    age: Number,
})

const User = mongoose.model('User', userSchema)

const createUser = (... args) => User.create(...args)
const findUsers = (...args) => User.find(...args)
const findOne = (...args) => User.findOne(...args)
const updateUser = (...args) => User.findByIdAndUpdate(...args)
const deleteUser = (...args) => User.findByIdAndDelete(...args)
const deleteAll = (...args) => User.deleteManu(...args)
module.exports = User