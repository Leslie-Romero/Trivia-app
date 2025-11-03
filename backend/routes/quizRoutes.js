var express = require('express');
var router = express.Router();
var quizController = require('../controllers/quizController.js');
/**
 * POST
 */
router.post('/start', quizController.startQuiz);
router.post('/import', quizController.importQuestions);
router.post('/question/submit', quizController.submitAnswer);

module.exports = router;