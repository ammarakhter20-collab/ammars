import React, { useState, useRef, useEffect } from 'react';
import Simple from '../../../Components/Buttons/Simple';
import LoadingSpinner from '../../../Components/LoadingSpinner/LoadingSpinner';

const AddMarks = ({ selectedGroup, onclose, examWeightage, onAddClick, examData }) => {


    const cardRef = useRef(null);
    const [feedback, setFeedback] = useState(null);
    const [marksData, setMarksData] = useState({});
    const [marksWithoutCLO, setMarksWithoutCLO] = useState({});
    const [loadingSpinner, setLoadingSpinner] = useState(false);

    const handleClick1 = () => {
        onclose();
    };








    const handleFeedbackChange = (event) => {
        setFeedback(event.target.value);
    };

    const handleInputChange = (e, studentId, cloId, questionId) => {
        const value = parseInt(e.target.value);
        setMarksData(prevState => ({
            ...prevState,
            [studentId]: {
                ...prevState[studentId],
                [cloId]: {
                    ...prevState[studentId]?.[cloId],
                    [questionId]: value.toString(),
                }
            }
        }));
    };

    const handleInputChangeWithoutCLO = (e, studentId) => {
        const value = parseInt(e.target.value);
        setMarksWithoutCLO(prevState => ({
            ...prevState,
            [studentId]: value.toString()
        }));
    };

    const handleAddClickwithoutCLO = () => {
        let valid = true;

        for (const studentId in marksWithoutCLO) {
            const value = marksWithoutCLO[studentId];
            if (value === '' || isNaN(parseInt(value)) || parseInt(value) > examWeightage) {
                valid = false;
                break;
            }
        }

        if (valid) {
            const evaluations = Object.keys(marksWithoutCLO).map(studentId => ({
                studentId,
                marks: parseInt(marksWithoutCLO[studentId])
            }));

            onAddClick(evaluations, feedback);
            onclose();
        } else {
            console.log("Form is not valid");
            alert("Please enter valid marks (0-" + examWeightage + ") for all students.");
        }
    };

    const handleAddClick = () => {
        let valid = true;

        for (const studentId in marksData) {
            for (const cloId in marksData[studentId]) {
                for (const questionId in marksData[studentId][cloId]) {
                    const value = marksData[studentId][cloId][questionId];
                    const maxMarks = examData.schedule[0].CreatedExam.CLOForExams.CLOs
                        .find(clo => clo._id === cloId)
                        .Questions.find(question => question._id === questionId)
                        .marks;
                    if (value === null || isNaN(parseInt(value)) || parseInt(value) > maxMarks) {
                        valid = false;
                        break;
                    }
                }
            }
        }

        if (valid) {
            const evaluations = Object.keys(marksData).map(studentId => ({
                studentId,
                evaluations: Object.keys(marksData[studentId]).map(cloId => ({
                    cloForExamId: examData.schedule[0].CreatedExam.CLOForExams._id,
                    cloEvaluations: Object.keys(marksData[studentId][cloId]).map(questionId => ({
                        cloId,
                        questions: [{
                            questionId,
                            marks: parseInt(marksData[studentId][cloId][questionId])
                        }]
                    }))
                }))
            }));

            onAddClick(evaluations, feedback);
            onclose();
        } else {
            console.log("Form is not valid");
            alert("Please enter valid marks for all questions.");
        }
    };

    // useEffect(() => {
    //     const handleClickOutside = (event) => {
    //         if (cardRef.current && !cardRef.current.contains(event.target)) {
    //             handleClick1();
    //         }
    //     };

    //     document.addEventListener('mousedown', handleClickOutside);

    //     return () => {
    //         document.removeEventListener('mousedown', handleClickOutside);
    //     };
    // }, []);

    return (
        <>
            {examData && (
                <div className=''>
                    {(examData.schedule && examData.schedule.length > 0 && examData.schedule[0].CreatedExam.CLOForExams && examData.schedule[0].CreatedExam.CLOForExams.CLOs && examData.schedule[0].CreatedExam.CLOForExams.CLOs.length > 0) ? (
                        <div>
                            {examData.schedule[0].CreatedExam.CLOForExams.CLOs.map((clo, cloIndex) => (
                                <div key={cloIndex} className="content-center bg-white w-full h-full rounded-md pb-8">
                                    <div className="bg-secondary rounded-md flex justify-center h-10 my-5">
                                        <span className='my-auto'>{clo.CLOCode}</span>
                                    </div>
                                    <div className='rounded-md flex justify-start border border-gray-400 h-10 my-5'>
                                        <span className="my-auto text-gray-600 mx-5">
                                            {clo.Title}
                                        </span>
                                    </div>
                                    {clo.Questions.map((question, questionIndex) => (
                                        <div key={questionIndex} className=''>
                                            <div className="flex justify-start h-10 my-5">
                                                <span className='rounded-md text-white bg-primary h-full my-auto w-28 flex items-center px-4'>
                                                    {`${clo.CLOCode} (${question.shortCode}) `}
                                                </span>
                                            </div>
                                            <div className='rounded-md flex justify-start border border-gray-400 h-10 my-5'>
                                                <span className="my-auto text-gray-600 mx-5">
                                                    {question.question}
                                                </span>
                                            </div>
                                            <div className='items-center my-5 w-[40.33%] mx-auto border border-gray-400 border-lg shadow-2xl shadow-gray-600'>
                                                <h4 className='flex justify-center text-indigo-950 my-6 text-2xl'>Assign Marks</h4>
                                                <div className="mb-4">
                                                    <table className="w-full text-center border-collapse text-xs text-indigo-950 uppercase">
                                                        <thead>
                                                            <tr>
                                                                <th className="px-4 py-2">Name</th>
                                                                <th className="px-4 py-2">Registration No.</th>
                                                                <th className="px-4 py-2">Marks</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {selectedGroup && selectedGroup.map((member, memberIndex) => (
                                                                <tr key={memberIndex}>
                                                                    <td className="px-4 py-2">{member.Name}</td>
                                                                    <td className="px-4 py-2">{member.RegistrationNo}</td>
                                                                    <td className="px-6 py-3">
                                                                        <input
                                                                            type="text"
                                                                            name={`marks_${member._id}_${clo._id}_${question._id}`}
                                                                            id={`marks_${member._id}_${clo._id}_${question._id}`}
                                                                            className='w-7 border rounded-md bg-gray-50'
                                                                            onChange={(e) => handleInputChange(e, member._id, clo._id, question._id)}
                                                                        />/{question.marks}
                                                                    </td>
                                                                </tr>
                                                            ))}
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ))}
                            <div className="content-center bg-white w-full">
                                <div className='  mx-auto'>

                                    <span className="text-2xl text-indigo-950 text-left mx-5" >Feedback</span>

                                    <div className=' mx-10'>
                                        <textarea name="feedback"
                                            id="feedback"
                                            className='w-full border border-gray-400 rounded-lg h-24'
                                            value={feedback}
                                            onChange={handleFeedbackChange}>

                                        </textarea>

                                    </div>
                                </div>
                            </div>

                            <div className='flex justify-center'>
                                <Simple text={'Done'} onClick={handleAddClick} />
                            </div>
                        </div>
                    ) : (
                        <div className="bg-white shadow-md rounded-lg p-6 w-[30%] h-auto relative mx-auto" ref={cardRef}>
                            <button className="absolute top-2 right-2 text-gray-600 focus:outline-none" onClick={() => onclose()}>
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                            <h4 className='flex justify-center text-indigo-950'>Assign Marks</h4>
                            <div className="mb-4">
                                <table className="w-full text-center border-collapse text-xs text-indigo-950 uppercase">
                                    <thead>
                                        <tr>
                                            <th className="px-4 py-2">Name</th>
                                            <th className="px-4 py-2">Registration No.</th>
                                            <th className="px-4 py-2">Marks</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {selectedGroup && selectedGroup.map((member, index) => (
                                            <tr key={index}>
                                                <td className="px-4 py-2">{member.Name}</td>
                                                <td className="px-4 py-2">{member.RegistrationNo}</td>
                                                <td className="px-6 py-3">
                                                    <input
                                                        type="text"
                                                        name={`marks_${member._id}`}
                                                        id={`marks_${member._id}`}
                                                        className='w-7 border rounded-md bg-gray-50'
                                                        onChange={(e) => handleInputChangeWithoutCLO(e, member._id)}
                                                    />/{examWeightage}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <div className='flex justify-center'>
                                <Simple text={'Done'} onClick={handleAddClickwithoutCLO} />
                            </div>
                        </div>
                    )}
                </div>
            )}
        </>
    );
};

export default AddMarks;
