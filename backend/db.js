// backend/db.js
const mongoose = require('mongoose');

mongoose.connect("mongodb+srv://commonbros123:common123@cluster0.zjarp9z.mongodb.net/payTM")

// Create a Schema for Users
const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
        minLength: 3,
        maxLength: 30
    },
    password: {
        type: String,
        required: true,
        minLength: 6
    },
    firstName: {
        type: String,
        required: true,
        trim: true,
        minLength:3,
        maxLength: 50
    },
    lastName: {
        type: String,
        required: true,
        trim: true,
        minLength:3,
        maxLength: 50
    }
});

const accountSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId, // Reference to User model , this also enshoures that their is a correspoding user in the User db, only if a user with a certail id exist then only you can input something to accountschema
        ref: 'User',
        required: true
    },
    balance: {
        type: Number,
        required: true
    }
});

const Account = mongoose.model('Account', accountSchema);
const User = mongoose.model('User', userSchema);

module.exports = {
	User,
  Account,
};