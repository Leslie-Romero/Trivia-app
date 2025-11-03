import {useState, useEffect } from 'react';
import axios from 'axios';
import styles from './Quiz.module.css';
import he from 'he';

function Quiz() {
    const [questions, setQuestions] = useState([]);
    const [questionIndex, setQuestionIndex] = useState(0);
    const [shuffledAnswers, setShuffledAnswers] = useState([]);
    const [score, setScore] = useState(0);
    const [allScores, setAllScores] = useState([]);
    const [totalScore, setTotalScore] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    // Fetch the questions at the star
    useEffect(function(){
        const getQuestions = async () => {
            const res = await axios.post('http://localhost:3001/quiz/start', {}, {withCredentials: true});
            setQuestions(res.data.questions);
        }
        getQuestions();
    }, []);

    const currentQuestion = questions[questionIndex];

    useEffect(function() {
        if (currentQuestion){
            const shuffle = currentQuestion.incorrect_answers.concat(currentQuestion.correct_answer).sort(() => Math.random() - 0.5);
            setShuffledAnswers(shuffle);
        }
    }, [currentQuestion])

    const handleAnswer = async () => {
        const current = questions[questionIndex];
        const timestamp = Date.now();
        const res = await axios.post("http://localhost:3001/quiz/question/submit", 
            {
                questionId: current._id,
                selectedAnswer: selectedAnswer,
                timestamp: timestamp
            }
            , { withCredentials: true });
        const answerInfo = res.data;
        setScore(answerInfo.score);
        setAllScores(s => s.concat(score));
        setTotalScore(answerInfo.totalScore);
        setQuestionIndex(i => i+1);
    }

    if (!questions.length) return <div>Loadig quiz...</div>
    if (questionIndex >= questions.length){
        return (
            <div>
                <h1 className={styles.completed}>Quiz completed!</h1>
                <table style={{ marginLeft:'auto', marginRight:'auto' }}>
                    <tbody>
                        {allScores
                            .map((score, indx) => (
                                <tr>
                                    <td align='left' className={styles.stats}> Question {indx+1} | </td>
                                    <td className={styles.statsSecondary}>&nbsp;{score}</td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
                
                <p className={styles.statsTotal}>Total score | {totalScore.toFixed(2)}</p>
                <div className={styles.center}>
                    <button onClick={async () => {
                        const res = await axios.post('http://localhost:3001/quiz/start', {}, {withCredentials: true});
                        setQuestions(res.data.questions);
                        setQuestionIndex(0);
                        setTotalScore(0);
                        setScore(0);
                        setAllScores([]);
                    }} className={styles.restart}>Restart</button>
                </div>
            </div>
        )
    }

    return (
        <div className={styles.quizBody}>
            <div className={styles.quizHeader}>
                <div className={styles.stats}>
                    <span>Last score: {score.toFixed(2)} | </span>
                    <span>Total score: {totalScore.toFixed(2)}</span>
                </div>
                <br/>
                <div className={styles.questionNumber}>
                    <span >Question: {questionIndex+1} / 10</span>
                </div>
            </div>
            <div className={styles.questionBody}>
                <div>
                    <h1 className={styles.question}>{he.decode(currentQuestion.question)}</h1>
                </div>
                <div>
                    {shuffledAnswers
                        .map((ans, indx) => (
                            <button key={indx} onClick={() => setSelectedAnswer(ans)} className={styles.btn}>
                                {he.decode(ans)}
                            </button>
                        ))}
                </div>
            </div>
            <button onClick={() => handleAnswer()} className={styles.next}>Next</button>
        </div>
            
    );
}

export default Quiz;