import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Exams.css";

function Exams() {
    const navigate = useNavigate();
    const [search, setSearch] = useState("");

    const exams = [

        {
            title: "Java Assessment",
            duration: "30 Minutes",
            level: "Medium",
            questions: 25
        },

        {
            title: "React Evaluation",
            duration: "20 Minutes",
            level: "Easy",
            questions: 20
        },

        {
            title: "SQL Challenge",
            duration: "25 Minutes",
            level: "Medium",
            questions: 30
        },

        {
            title: "DSA Coding Test",
            duration: "45 Minutes",
            level: "Hard",
            questions: 15
        }

    ];

    const filteredExams = exams.filter((exam) =>
        exam.title.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <div className="exams-page">

            {/* HEADER */}

            <div className="exam-header">

                <div>

                    <h1>Available Exams</h1>

                    <p>
                        Attend assessments and improve your technical skills.
                    </p>

                </div>

                <input
                    type="text"
                    placeholder="Search exams..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

            </div>

            {/* EXAM CARDS */}

            <div className="exam-grid">

                {filteredExams.map((exam, index) => (

                    <div className="exam-card" key={index}>

                        <div className="exam-top">

                            <h2>{exam.title}</h2>

                            <span className={`badge ${exam.level.toLowerCase()}`}>
                                {exam.level}
                            </span>

                        </div>

                        <div className="exam-details">

                            <p>
                                Duration: <strong>{exam.duration}</strong>
                            </p>

                            <p>
                                Questions: <strong>{exam.questions}</strong>
                            </p>

                        </div>

                        <button onClick={() => navigate("/test")}>
    Start Exam
</button>

                    </div>

                ))}

            </div>

        </div>

    );
}

export default Exams;