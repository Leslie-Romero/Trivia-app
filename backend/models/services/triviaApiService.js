const axios = require('axios');
var QuestionModel = require('../questionModel.js');

const fetchQuestions = async (amount = 50) => {
    const response = await axios.get(`https://opentdb.com/api.php?amount=${amount}`, {
        validateStatus: function (status) {
            return status;
        }
    });
    return response.data.results;
};

module.exports = { fetchQuestions }; // importTriviaData, loadQuestionsIfNeeded };
