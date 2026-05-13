import React, { useState } from "react";

import "../styles/TestPage.css";

function TestPage() {

    const questions = [

        {
            question: "What is Java?",
            options: [
                "Programming Language",
                "Database",
                "Operating System",
                "Browser"
            ],
            answer: "Programming Language"
        },

        {
            question: "Which hook is used in React for state?",
            options: [
                "useFetch",
                "useState",
                "useRouter",
                "useJava"
            ],
            answer: "useState"
        },

        {
            question: "Which SQL command is used to fetch data?",
            options: [
                "INSERT",
                "DELETE",
                "SELECT",
                "UPDATE"
            ],
            answer: "SELECT"
        }

    ];

    const [currentQuestion, setCurrentQuestion] = useState(0);

    const [selectedAnswer, setSelectedAnswer] = useState("");

    const handleNext = () => {

        if(currentQuestion < questions.length - 1){

            setCurrentQuestion(currentQuestion + 1);

            setSelectedAnswer("");
        }
    };

    const handlePrevious = () => {

        if(currentQuestion > 0){

            setCurrentQuestion(currentQuestion - 1);

            setSelectedAnswer("");
        }
    };

    return (

        <div className="test-page">

            {/* HEADER */}

            <div className="test-header">

                <h1>Online Assessment</h1>

                <div className="timer">
                    30:00
                </div>

            </div>

            {/* QUESTION CARD */}

            <div className="question-card">

                <h2>
                    Question {currentQuestion + 1}
                </h2>

                <p className="question-text">
                    {questions[currentQuestion].question}
                </p>

                {/* OPTIONS */}

                <div className="options">

                    {questions[currentQuestion].options.map((option, index) => (

                        <div
                            key={index}
                            className={`option ${selectedAnswer === option ? "selected" : ""}`}
                            onClick={() => setSelectedAnswer(option)}
                        >

                            {option}

                        </div>

                    ))}

                </div>

                {/* BUTTONS */}

                <div className="buttons">

                    <button
                        onClick={handlePrevious}
                        disabled={currentQuestion === 0}
                    >
                        Previous
                    </button>

                    {currentQuestion === questions.length - 1 ? (

                        <button className="submit-btn">
                            Submit Test
                        </button>

                    ) : (

                        <button onClick={handleNext}>
                            Next
                        </button>

                    )}

                </div>

            </div>

        </div>

    );
}

export default TestPage;