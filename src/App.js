import React, { useState, useEffect } from "react";
import "./index.css";
import question from "./Que.jsx";

export default function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [timeLeft, setTimeLeft] = useState(30);

  const handleAnswerSelect = (isCorrect, answerId) => {
    setIsAnswered(true);
    setSelectedAnswer(answerId);
    if (isCorrect) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    setIsAnswered(false);
    setSelectedAnswer(null);
    setTimeLeft(30);

    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < question.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      setShowScore(true);
    }
  };

  const handleEndExam = () => {
    setShowScore(true);
  };

  useEffect(() => {
    if (timeLeft > 0 && !showScore && !isAnswered) {
      const timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !showScore) {
      handleNextQuestion();
    }
  }, [timeLeft, showScore, isAnswered]);

  const progress = ((currentQuestion + 1) / question.length) * 100;

  return (
    <div className="app-container">
      <header className="header">
        <h2>Quiz Test</h2>
        <p>Answer the questions before time runs out!</p>
      </header>

      {!showScore && (
        <div className="status-bar">
          <p><strong>Total:</strong> {question.length}</p>
          <p><strong>Q:</strong> {currentQuestion + 1}/{question.length}</p>
          <p><strong>Time:</strong> <span className={timeLeft <= 10 ? "red" : "green"}>{timeLeft}s</span></p>
        </div>
      )}

      <div className="progress">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>

      <main className="card">
        {showScore ? (
          <div className="score-section">
            <h2>Quiz Complete!</h2>
            <h1>{score} / {question.length}</h1>
            <button className="restart" onClick={() => window.location.reload()}>Restart Quiz</button>
          </div>
        ) : (
          <>
            <h4 className="question">
              Q{currentQuestion + 1}. {question[currentQuestion].quename}
            </h4>

            <div className="options">
              {question[currentQuestion].queans.map((item, index) => (
                <label
                  key={index}
                  className={`option ${selectedAnswer === index 
                    ? item.anstype ? "correct" : "wrong" 
                    : ""}`}
                >
                  <input
                    type="radio"
                    name="answer"
                    checked={selectedAnswer === index}     // ✅ This line ensures reset on next question
                    disabled={isAnswered}
                    onChange={() => handleAnswerSelect(item.anstype, index)}
                  />
                  {item.ans}
                </label>
              ))}
            </div>

            <div className="actions">
              <button onClick={handleEndExam} className="end-btn">End Exam</button>
              <button onClick={handleNextQuestion} disabled={!isAnswered} className="next-btn">
                {currentQuestion === question.length - 1 ? "Finish" : "Next"}
              </button>
            </div>
          </>
        )}
      </main>

      <footer className="footer">
        © {new Date().getFullYear()} Quiz App. All rights reserved.
      </footer>
    </div>
  );
}