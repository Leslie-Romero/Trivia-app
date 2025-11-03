var mongoose = require('mongoose');
var axios = require('axios');
var Schema   = mongoose.Schema;

var questionSchema = new Schema({
    'type' : String,
    'difficulty' : String,
    'category' : String,
    'question' : { type: String, unique: true },
    'correct_answer' : String,
    'incorrect_answers' : [String]
});

var Question = mongoose.model('question', questionSchema);
module.exports = Question;