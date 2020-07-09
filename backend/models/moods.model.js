const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const moodSchema = new Schema({
    username: { type: String, required: true},    
    date: { type: Date, required: true},    
    rate: { type: Number, required: true},    
}, {
    timestamp: true,
});

const Mood = mongoose.model('Mood', moodSchema);

module.exports = Mood; 