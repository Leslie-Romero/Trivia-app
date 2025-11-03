const Question = require('../models/questionModel.js');
var QuestionModel = require('../models/questionModel.js');
const { fetchQuestions } = require('../models/services/triviaApiService.js');

/**
 * quizController.js
 * 
 * @description :: Server-side logic for managing the Trivia questions.
 */
module.exports = {
    /**
     * quizController.importQuestions()
     */
    importQuestions: async (req, res) => {
        try {
            const questions = await fetchQuestions(50);
            const cleanQuestions = questions.map(q => ({
                type: q.type,
                difficulty: q.difficulty,
                category: q.category,
                question: q.question,
                correct_answer: q.correct_answer,
                incorrect_answers: q.incorrect_answers,
            }));

            console.log(questions);

            // Save the questions into the database
            const savedQuestions = await QuestionModel.insertMany(cleanQuestions, { ordered: false });
            res.status(201).json(savedQuestions);
        } catch (err) {
            return res.status(500).json({
                message: 'Error importing questions from Trivia API',
                error: err
            });
        }
    },
    importQuestionsStart: async () => {
        try {
            const questions = await fetchQuestions(50);
            const cleanQuestions = questions.map(q => ({
                type: q.type,
                difficulty: q.difficulty,
                category: q.category,
                question: q.question,
                correct_answer: q.correct_answer,
                incorrect_answers: q.incorrect_answers,
            }));

            console.log(questions);

            // Save the questions into the database
            const savedQuestions = await QuestionModel.insertMany(cleanQuestions, { ordered: false });
        } catch (err) {
            console.err(err);
        }
    },
    startQuiz: async (req, res) => {
        try {
            // Take 10 questions from the MongoDB database
            const questions = await QuestionModel.aggregate([{ $sample: { size: 10 } }]);

            // Save start time, index, correct answers and score in the session
            req.session.quiz = {
                startTime: Date.now(),
                currentIndex: 0,
                questions: questions.map(q => ({
                    _id: q._id.toString(),
                    correct_answer: q.correct_answer,
                })),
                score: 0,
                times: [],
            };

            // Send status code 200 (OK)
            res.status(200).json({questions});
        } catch (err) {
            return res.status(500).json({
                message: 'Error starting quiz',
                error: err
            });
        }
    },
    submitAnswer: async (req, res) => {
        try {
            // Passed objects from the frontend
            const { questionId, selectedAnswer, timestamp } = req.body;
            console.log("Current session:", req.session.quiz);

            if (!req.session.quiz) {
                return res.status(400).json({ message: "No active quiz session" });
            }
            // Saved objects from the session
            const { startTime, currentIndex, questions, score, times } = req.session.quiz;

            if (currentIndex >= questions.length) {
                return res.status(400).json({ message: "Quiz already completed!" });
            }

            // Calculate the time
            let answerTime = 0;
            if (currentIndex === 0) {
                answerTime = (timestamp - startTime)/1000;
            } else {
                answerTime = (timestamp - times[currentIndex - 1])/1000;
            }
            req.session.quiz.times.push(timestamp);
            // Check correct answer and calculate score
            let scoreValue = 0;
            const correct = questions[currentIndex];
            if (correct._id === questionId && correct.correct_answer === selectedAnswer) {
                scoreValue = Math.pow((Math.E), (-0.2)*answerTime)*10000;
                scoreValue = Math.round(scoreValue)/100;
                console.log("Score value:", scoreValue);
                req.session.quiz.score += scoreValue;
            }

            req.session.quiz.currentIndex++;

            res.status(200).json({
                answerTime: answerTime,
                score: scoreValue,
                totalScore: req.session.quiz.score,
            });
        } catch (err){
            console.err(err);
            return res.status(500).json({
                message: 'Error submitting answer',
                error: err
            });
        }
        
    }
};