import React, { useState, useEffect, useRef } from 'react'
import CardOneButton from '../../../Components/Cards/CardOnebutton'
import LoadingSpinner from '../../../Components/LoadingSpinner/LoadingSpinner';
import Simple from '../../../Components/Buttons/Simple';
import Select from 'react-select';
import AccordionGenericTable from '../../../TESTING/AccordionTableGeneric';
import { initFlowbite, } from 'flowbite';
import axios from 'axios';
import { Navigate } from 'react-router-dom';
import GenAccor from '../../../Components/Accordians/GenAccor';



const CoodResults = () => {

    const [loadingSpinner, setLoadingSpinner] = useState(false);
    const [showResultsSelectCard, setShowResultsSelectCard] = useState(false);
    const [showResult, setShowResult] = useState(false);
    const [showOverallResult, setShowOverAllResult] = useState(false);
    const [showPortalResult, setShowPortalResult] = useState(false);
    const [termData, setTermData] = useState([]);
    const [filteredResults, setFilteredResults] = useState(null);
    const [portalResults, setPortalResults] = useState(null);
    const [term, setTerm] = useState('');
    const [exam, setExam] = useState('');
    const [AllExamTypes, setAllExamTypes] = useState('');
    const [examData, setExamData] = useState([]);
    const [resultsdata, setResultsData] = useState([]);
    const [questions, setQuestions] = useState([]);
    const [students, setStudents] = useState([]);
    const [tabheading, setTabHeading] = useState(null);
    const [overAllResult, setOverAllResult] = useState(null)
    const [portalResult, setPortalResult] = useState(null)




    const handletermChange = (selectedOption) => {
        setTerm(selectedOption);
    };
    const handleExamChange = (selectedOption) => {

        setExam(selectedOption);

    };
    const handleViewResult = () => {
        setResultsData(null)

        console.log("Term ID:", term && term._id);
        console.log("Exam Name:", exam && exam.value);


        if (exam.value === 'portal_result_list') {
            console.log("Portal Result")
            fetchResultsData(term._id, exam.value)
            setShowResultsSelectCard(false);
            setShowResult(false);
            setShowOverAllResult(false)
            setShowPortalResult(true)
        }
        else if (exam.value === 'overall_result_list') {

            console.log("Overall Result")
            fetchResultsData(term._id, exam.value)
            setShowResultsSelectCard(false);
            setShowResult(false);
            setShowPortalResult(false)
            setShowOverAllResult(true)


        } else {
            fetchResultsData(term._id, exam.value)
            setShowResultsSelectCard(false);
            setShowOverAllResult(false)
            setShowPortalResult(false)
            setShowResult(true);

        }
        setTabHeading(exam.value);
        // setExam('')
        // setTerm('')


    };






    const handleViewResults = () => {
        setShowResultsSelectCard(true);


    }

    let totalMarks
















    const fetchResultsData = async (termId, examName) => {
        try {
            setLoadingSpinner(true);
            const nkey = localStorage.getItem('key');
            const token = JSON.parse(nkey);
            const userData = localStorage.getItem('user');
            // const parsedUserData = JSON.parse(userData);
            // const userid = parsedUserData._id;
            let response = ''
            if (examName === 'overall_result_list' || examName === "portal_result_list") {
                response = await fetch(`/api/EvaluateExamRoutes/getExamEvaluationsbyTerm/${termId}`, {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'

                    },
                });

            } else {
                response = await fetch(`/api/EvaluateExamRoutes/getExamEvaluations/${termId}/${examName}`, {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'

                    },
                });

            }
            if (!response.ok) {
                throw new Error('Failed to fetch Data');
            }
            const data = await response.json();
            //Fetched  Data
            console.log(data, 'fetched Results')
            // const dataofterm = data.fypTerms.map((term, index) => ({
            //     ...term,
            //     label: term.sessionTerm,
            //     value: term._id,
            // }))
            const EVAL = data.evaluation.evaluations
            setResultsData(EVAL);


            console.log("EVAL", EVAL)




            if (EVAL && Array.isArray(EVAL)) {
                let students = [];

                if (exam.value === "overall_result_list") {
                    const studentsMap = {};

                    EVAL.forEach(exam => {
                        // Remove hyphens and other special characters from examName
                        const sanitizedExamName = exam.examName.replace(/[^a-zA-Z0-9]/g, '');

                        exam.students.forEach(student => {
                            const { registrationNumber, name, obtainedAverage } = student;

                            if (!studentsMap[registrationNumber]) {
                                studentsMap[registrationNumber] = {
                                    registrationNumber,
                                    name,
                                    exams: {}
                                };
                            }

                            studentsMap[registrationNumber].exams[sanitizedExamName] = obtainedAverage;
                        });
                    });
                    console.log(studentsMap, "OverAll Results of Students")

                    // const result =  Object.values(studentsMap);
                    setOverAllResult(studentsMap)


                }
                else if (exam.value === "portal_result_list") {
                    const part_1_exams = ["Orientation", "Proposal", "Mid-I", "Attendance-I", "Final-I"];
                    const part_2_exams = ["Mid-II", "Attendance-II", "Final-II"];

                    const studentsMap = [];

                    console.log(EVAL, "OKOKOO");

                    EVAL.forEach(exam => {
                        exam.students.forEach(student => {
                            const { registrationNumber, name, obtainedAverage } = student;
                            if (!studentsMap[registrationNumber]) {
                                studentsMap[registrationNumber] = {
                                    registrationNumber,
                                    name,
                                    part1: { A1: 0, A2: 0, Q1: 0, Q2: 0, M1: 0, M2: 0, A3: 0, A4: 0, Q3: 0, Q4: 0, F1: 0, F2: 0, F3: 0, F4: 0 },
                                    part2: { A1: 0, A2: 0, Q1: 0, Q2: 0, M1: 0, M2: 0, A3: 0, A4: 0, Q3: 0, Q4: 0, F1: 0, F2: 0, F3: 0, F4: 0 }
                                };
                            }

                            let midTermSplit;
                            let finalTermSplit;
                            let finalTermRemainingSplit;
                            let remainingSplit;

                            if (part_1_exams.includes(exam.examName)) {
                                // Handle Part 1 exams
                                if (exam.examName === "Mid-I") {
                                    midTermSplit = obtainedAverage / 2;
                                    studentsMap[registrationNumber].part1.M1 += midTermSplit;
                                    studentsMap[registrationNumber].part1.M2 += midTermSplit;
                                } else if (exam.examName === "Final-I") {
                                    finalTermSplit = obtainedAverage * 0.4 / 4;
                                    studentsMap[registrationNumber].part1.F1 += finalTermSplit;
                                    studentsMap[registrationNumber].part1.F2 += finalTermSplit;
                                    studentsMap[registrationNumber].part1.F3 += finalTermSplit;
                                    studentsMap[registrationNumber].part1.F4 += finalTermSplit;
                                } else {
                                    remainingSplit = (obtainedAverage * 0.1 + obtainedAverage * 0.4) / 8;
                                    studentsMap[registrationNumber].part1.A1 += remainingSplit;
                                    studentsMap[registrationNumber].part1.A2 += remainingSplit;
                                    studentsMap[registrationNumber].part1.Q1 += remainingSplit;
                                    studentsMap[registrationNumber].part1.Q2 += remainingSplit;
                                    studentsMap[registrationNumber].part1.A3 += remainingSplit;
                                    studentsMap[registrationNumber].part1.A4 += remainingSplit;
                                    studentsMap[registrationNumber].part1.Q3 += remainingSplit;
                                    studentsMap[registrationNumber].part1.Q4 += remainingSplit;
                                }
                            } else if (part_2_exams.includes(exam.examName)) {
                                // Handle Part 2 exams
                                if (exam.examName === "Mid-II") {
                                    midTermSplit = obtainedAverage / 2;
                                    studentsMap[registrationNumber].part2.M1 += midTermSplit;
                                    studentsMap[registrationNumber].part2.M2 += midTermSplit;
                                } else if (exam.examName === "Final-II") {
                                    finalTermSplit = obtainedAverage * 0.4 / 4;
                                    studentsMap[registrationNumber].part2.F1 += finalTermSplit;
                                    studentsMap[registrationNumber].part2.F2 += finalTermSplit;
                                    studentsMap[registrationNumber].part2.F3 += finalTermSplit;
                                    studentsMap[registrationNumber].part2.F4 += finalTermSplit;
                                } else {
                                    remainingSplit = (obtainedAverage * 0.1 + obtainedAverage * 0.4) / 8;
                                    studentsMap[registrationNumber].part2.A1 += remainingSplit;
                                    studentsMap[registrationNumber].part2.A2 += remainingSplit;
                                    studentsMap[registrationNumber].part2.Q1 += remainingSplit;
                                    studentsMap[registrationNumber].part2.Q2 += remainingSplit;
                                    studentsMap[registrationNumber].part2.A3 += remainingSplit;
                                    studentsMap[registrationNumber].part2.A4 += remainingSplit;
                                    studentsMap[registrationNumber].part2.Q3 += remainingSplit;
                                    studentsMap[registrationNumber].part2.Q4 += remainingSplit;
                                }
                            }
                        });
                    });


                    setPortalResult(studentsMap);

                    console.log(studentsMap, "map");

                }
                else {

                    EVAL.forEach(instance => {

                        examName = instance.examName
                        if (instance.students) {
                            students = students.concat(instance.students);

                        }
                    });
                }
                setStudents(students)

                console.log(students, "all students");

                let ques
                if ((students.length > 0) && (exam.value === "Attendance" || exam.value === "Orientation")) {
                    console.log("ERROR in here")

                    const attendance_percentage = getAttendanceandOrientationMarks(students)
                    console.log(attendance_percentage, "CONSOLED QUES");
                    setQuestions(attendance_percentage)
                }
                else {
                    ques = getQuestions(students);
                    console.log(ques, "Yo Check this")
                    setQuestions(ques);
                    totalMarks = getTotalMarksForQuestions(students);

                }
            }



        } catch (error) {

            console.error('Error fetching Data:', error.message);
        } finally {
            setLoadingSpinner(false);
        }
    };























    const fetchTermData = async () => {
        try {
            setLoadingSpinner(true);
            const nkey = localStorage.getItem('key');
            const token = JSON.parse(nkey);
            const userData = localStorage.getItem('user');
            // const parsedUserData = JSON.parse(userData);
            // const userid = parsedUserData._id;
            const response = await fetch(`/api/auth/getTermdata`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'

                },
            });
            if (!response.ok) {
                throw new Error('Failed to fetch Data');
            }
            const data = await response.json();
            //Fetched  Data
            console.log(data, 'fetched Term Data')
            const dataofterm = data.fypTerms.map((term, index) => ({
                ...term,
                label: term.sessionTerm,
                value: term._id,
            }))
            setTermData(dataofterm);
        } catch (error) {
            console.error('Error fetching Data:', error.message);
        } finally {
            setLoadingSpinner(false);
        }
    };
    const fetchExamTypes = async () => {
        try {
            setLoadingSpinner(true);
            const key = JSON.parse(localStorage.getItem("key"));
            const config = { headers: { Accept: 'application/json', Authorization: `Bearer ${key}` } };
            const url = '/api/ExamType/GetCreatedExamType';
            const response = await axios.get(url, config);

            if (response.status !== 497) {
                if (!response.data || !response.data.examTypes) {
                    console.error('Error fetching Exam Types:', response.statusText);
                    return;
                }
            } else {
                Navigate('/login');
            }

            console.log("Checking Exam Types", response.data.examTypes);

            // Transform exam types to the format expected by react-select
            const examOptions = response.data.examTypes.map((exam) => ({
                label: exam.examName,
                //  value: exam._id,
                value: exam.examName,
            }));

            // Add two more options
            const additionalOptions = [
                { label: 'Overall Result List', value: 'overall_result_list' },
                { label: 'Portal Result List', value: 'portal_result_list' }
            ];

            // Concatenate existing options with additional options
            const allOptions = [...additionalOptions, ...examOptions];

            setAllExamTypes(allOptions);
        } catch (error) {
            console.error('Error fetching Exam Types:', error.response ? error.response.data : error.message);
        } finally {
            setLoadingSpinner(false);
        }
    }


    const handleExportResultsClick = () => {


    }




    const getQuestions = (students) => {
        const questions = new Map();

        // Temporary storage to calculate averages
        const questionSums = {};
        const questionCounts = {};

        students.forEach(student => {
            student.evaluationsByExaminers.forEach(examiner => {
                examiner.examinations.forEach(examination => {
                    examination.questions.forEach(question => {
                        const shortCode = question.shortCode;

                        if (!questionSums[shortCode]) {
                            questionSums[shortCode] = 0;
                            questionCounts[shortCode] = 0;
                        }

                        questionSums[shortCode] += question.marksObtained;
                        questionCounts[shortCode] += 1;

                        questions.set(shortCode, {
                            question: question.question,
                            shortCode: question.shortCode,
                            marksObtained: 0, // Placeholder for average
                            totalMarks: question.totalMarks
                        });
                    });
                });
            });
        });

        // Calculate averages and update the questions map
        questions.forEach((value, key) => {
            value.marksObtained = questionSums[key] / questionCounts[key];
        });

        return Array.from(questions.values());
    };



    const getTotalMarksForQuestions = (students) => {
        const totalMarks = {};
        students.forEach(student => {
            student.evaluationsByExaminers.forEach(examiner => {
                examiner.examinations.forEach(examination => {
                    examination.questions.forEach(question => {
                        totalMarks[question.shortCode] = question.totalMarks;
                    });
                });
            });
        });
        return totalMarks;
    };





    const getAttendanceandOrientationMarks = (students) => {

        console.log(students, "Students in orientation")
        const attendanceMarks = [];
        students.forEach(student => {
            student.evaluationsByExaminers.forEach(examiner => {
                attendanceMarks.push({
                    student: student.name,
                    regno: student.registrationNumber,
                    totalWeightage: examiner.totalWeightage,
                    marksObtained: examiner.marks
                });
            });
        });
        return attendanceMarks;
    };

    const handleViewAttendanceClick = () => { }



    useEffect(() => {
        fetchTermData();
    }, [])
    useEffect(() => {
        fetchExamTypes();
    }, [])









    useEffect(() => {
        initFlowbite();
        initFlowbite();
        const indicator = document.getElementById('scroll-indicator');
        if (indicator) {
            const tabName = 'HoDResults';
            const selectedTab = document.querySelector(`[data-tab="${tabName}"]`);
            const topOffset = selectedTab.offsetTop;
            indicator.style.top = `${topOffset}px`;
        }
    }, []);
    return (
        <>
            {loadingSpinner ? ( // Show loading spinner while loading is true
                <LoadingSpinner />
            ) : (
                <div className='bg-slate-100 w-full h-full'>
                    <div className="mx-10 pt-12 flex flex-col gap-3">
                        {((
                            <div className='grid grid-cols-1, grid-flow-col w-[21%]'>
                                <div id="cardOneButton">
                                    <CardOneButton title={"Results"} butText={"View"} onClick={handleViewResults} />
                                </div>
                            </div>
                        ))}

                        {showResultsSelectCard && (
                            <div className='fixed top-5 left-0 w-full h-full flex justify-center items-center bg-black bg-opacity-30'>
                                <div className="bg-white shadow-md rounded-lg p-6 w-[30%] h-auto relative" /*ref={cardRef}*/>
                                    <button className="absolute top-2 right-2 text-gray-600 focus:outline-none" onClick={() => setShowResultsSelectCard(false)}>
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                        {/* <RxCross2 /> */}
                                    </button>
                                    <div>
                                        <h4 className='flex justify-center text-indigo-950 my-6 text-2xl'>Results</h4>
                                        <form>
                                            <div className="my-4">
                                                <label htmlFor='term' className="block text-md font-semibold text-gray-700">Exam Term
                                                    <Select
                                                        id='term'
                                                        name='term'
                                                        className={`bg-white border border-gray-300 text-black text-sm rounded-2xl block w-full p-2.5`}
                                                        options={termData}
                                                        isSearchable
                                                        onChange={handletermChange}
                                                        value={term}
                                                        placeholder='Select or type'
                                                    />
                                                </label>
                                            </div>
                                            <div className="my-4">
                                                <label htmlFor='exam' className="block text-md font-semibold text-gray-700">Exam Name
                                                    <Select
                                                        id='exam'
                                                        name='exam'
                                                        className={`bg-white border border-gray-300 text-black text-sm rounded-2xl block w-full p-2.5`}
                                                        //className="border p-4 h-14 border-gray-300 rounded-2xl shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm"

                                                        options={AllExamTypes}
                                                        isSearchable
                                                        onChange={handleExamChange} // Use handleDepartmentChange instead of handleDepartmentNameChange
                                                        value={exam}
                                                        placeholder='Select or type'
                                                    //isDisabled={modalMode === 'view'}
                                                    />
                                                </label>
                                            </div>
                                            <div className="col-span-1 flex justify-center my-2">
                                                <Simple text="Done" type="Submit" onClick={handleViewResult} />
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        )}


                        {showResult && (
                            <div>
                                <div id={`accordion-collapse-${1}`} data-accordion="collapse">
                                    <h2 id={`accordion-collapse-heading-timetable-${1}`}>
                                        <GenAccor text={tabheading} accordionId={1} />
                                    </h2>
                                    <div id={`accordion-collapse-body-timetable-${1}`} className="hidden" aria-labelledby={`accordion-collapse-heading-timetable-${1}`}>
                                        {(resultsdata && resultsdata.length > 0) ? (
                                            <div className="overflow-x-auto max-h-96 shadow-md sm:rounded-lg">
                                                <table className="w-full text-sm rtl:text-right text-center bg-white">
                                                    <thead className="text-xs text-indigo-900 uppercase bg-gray-50">
                                                        <tr>
                                                            <th>Reg no</th>
                                                            <th>Name</th>
                                                            {tabheading === "Attendance-I" || tabheading === "Attendance-II" || tabheading === "Orientation" ? (
                                                                <th>Obtained Marks</th>
                                                            ) : (
                                                                <>
                                                                    {students[0]?.obtainedAverageofCLO.map((clo, cloIdx) => (
                                                                        <th key={cloIdx}>{`CLO ${cloIdx + 1} (${clo.totalCLOPercentage.toFixed(2)})`}</th>
                                                                    ))}
                                                                    <th>Total</th>
                                                                </>
                                                            )}
                                                            {(tabheading === "Attendance-I" || tabheading === "Attendance-II") && (<th>Details</th>)}
                                                        </tr>
                                                    </thead>
                                                    <tbody className='text-indigo-950'>
                                                        {students.length > 0 ? (
                                                            students.map((student, studentIdx) => (
                                                                <tr key={studentIdx}>
                                                                    <td>{student.registrationNumber}</td>
                                                                    <td>{student.name}</td>
                                                                    {tabheading === "Attendance-I" || tabheading === "Attendance-II" || tabheading === "Orientation" ? (
                                                                        <td>{student.obtainedAverage?.toFixed(2)}</td>
                                                                    ) : (
                                                                        <>
                                                                            {student.obtainedAverageofCLO.map((clo, cloIdx) => (
                                                                                <td key={cloIdx}>{clo.averageCLOPercentage.toFixed(2)}</td>
                                                                            ))}
                                                                            <td>{student.obtainedAverageofCLO.reduce((total, clo) => total + clo.averageCLOPercentage, 0).toFixed(2)}</td>
                                                                        </>
                                                                    )}
                                                                    {(tabheading === "Attendance-I" || tabheading === "Attendance-II") && (
                                                                        <td>
                                                                            <button className='underlined' onClick={handleViewAttendanceClick}>view</button>
                                                                        </td>
                                                                    )}
                                                                </tr>
                                                            ))
                                                        ) : (
                                                            <tr>
                                                                <td colSpan={questions.length + 2}>No students found</td>
                                                            </tr>
                                                        )}
                                                    </tbody>
                                                </table>
                                            </div>
                                        ) : (
                                            <div className='overflow-x-auto max-h-96 shadow-md sm:rounded-lg rtl:text-right text-center text-xs text-indigo-900 uppercase bg-gray-50 py-10'>
                                                No Data Found
                                            </div>
                                        )}
                                    </div>

                                </div>
                            </div>
                        )}




                        {showOverallResult && (


                            <div>

                                <div id={`accordion-collapse-${2}`} data-accordion="collapse">
                                    <h2 id={`accordion-collapse-heading-timetable-${2}`}>
                                        <GenAccor text={"Overall Result"} accordionId={2} />
                                    </h2>
                                    <div id={`accordion-collapse-body-timetable-${2}`} className="hidden" aria-labelledby={`accordion-collapse-heading-timetable-${2}`}>
                                        <table className="w-full text-sm rtl:text-right text-center bg-white">
                                            <thead className="text-xs text-indigo-900 uppercase bg-gray-50">
                                                <tr>
                                                    <th>Sr no.</th>
                                                    <th>Reg no</th>
                                                    <th>Name</th>
                                                    <th>Proposal</th>
                                                    <th>Orientation</th>
                                                    <th>Mid I</th>
                                                    <th>Attendance</th>
                                                    <th>Final I</th>
                                                    <th>Total</th>
                                                    <th>Mid II</th>
                                                    <th>Attendance</th>
                                                    <th>Final II</th>
                                                    <th>Total</th>
                                                </tr>
                                            </thead>
                                            <tbody className='text-indigo-950'>
                                                {console.log(overAllResult, "Overall data consoled")}
                                                {overAllResult && Object.values(overAllResult).length > 0 ? (
                                                    Object.values(overAllResult).map((student, studentIdx) => (
                                                        <tr key={studentIdx}>
                                                            <td>{studentIdx + 1}</td>
                                                            <td>{student.registrationNumber}</td>
                                                            <td>{student.name}</td>
                                                            <td>{student.exams.Proposal || '-'}</td>
                                                            <td>{student.exams.Orientation || '-'}</td>
                                                            <td>{student.exams.MidI || '-'}</td>
                                                            <td>{student.exams.AttendanceI || '-'}</td>
                                                            <td>{student.exams.FinalI || '-'}</td>
                                                            <td>{student.exams.TotalI || '-'}</td>
                                                            <td>{student.exams.MidII || '-'}</td>
                                                            <td>{student.exams.AttendanceII || '-'}</td>
                                                            <td>{student.exams.FinalII || '-'}</td>
                                                            <td>{student.exams.TotalII || '-'}</td>
                                                        </tr>
                                                    ))
                                                ) : (
                                                    <tr>
                                                        <td colSpan={13}>No students found</td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>

                                    </div>
                                </div>
                            </div>

                        )}


                        {showPortalResult && (


                            <div>

                                <div id={`accordion-collapse-${3}`} data-accordion="collapse">
                                    <h2 id={`accordion-collapse-heading-timetable-${3}`}>
                                        <GenAccor text={"Portal Result"} accordionId={3} />
                                    </h2>
                                    <div id={`accordion-collapse-body-timetable-${3}`} className="hidden" aria-labelledby={`accordion-collapse-heading-timetable-${3}`}>
                                        <table className="w-full text-sm rtl:text-right text-center bg-white">
                                            <thead className="text-xs text-indigo-900 uppercase bg-gray-50">
                                                <tr>
                                                    <th>Sr no.</th>
                                                    <th>Reg no</th>
                                                    <th>Name</th>
                                                    <th>A1</th>
                                                    <th>A2</th>
                                                    <th>Q1</th>
                                                    <th>Q2</th>
                                                    <th>M1</th>
                                                    <th>M2</th>
                                                    <th>A3</th>
                                                    <th>A4</th>
                                                    <th>Q3</th>
                                                    <th>Q4</th>
                                                    <th>F1</th>
                                                    <th>F2</th>
                                                    <th>F3</th>
                                                    <th>F4</th>
                                                    <th>Total</th>
                                                    <th>A1</th>
                                                    <th>A2</th>
                                                    <th>Q1</th>
                                                    <th>Q2</th>
                                                    <th>M1</th>
                                                    <th>M2</th>
                                                    <th>A3</th>
                                                    <th>A4</th>
                                                    <th>Q3</th>
                                                    <th>Q4</th>
                                                    <th>F1</th>
                                                    <th>F2</th>
                                                    <th>F3</th>
                                                    <th>F4</th>
                                                    <th>Total</th>
                                                </tr>
                                            </thead>
                                            <tbody className="text-indigo-950">
                                                {console.log("ERRRRRRRRRORRRRRR ", portalResult)}
                                                {portalResult && Object.values(portalResult).length > 0 ? (
                                                    Object.values(portalResult).map((student, index) => (
                                                        <tr key={index}>
                                                            <td>{index + 1}</td>
                                                            <td>{student.registrationNumber}</td>
                                                            <td>{student.name}</td>
                                                            <td>{student.part1.A1.toFixed(2)}</td>
                                                            <td>{student.part1.A2.toFixed(2)}</td>
                                                            <td>{student.part1.Q1.toFixed(2)}</td>
                                                            <td>{student.part1.Q2.toFixed(2)}</td>
                                                            <td>{student.part1.M1.toFixed(2)}</td>
                                                            <td>{student.part1.M2.toFixed(2)}</td>
                                                            <td>{student.part1.A3.toFixed(2)}</td>
                                                            <td>{student.part1.A4.toFixed(2)}</td>
                                                            <td>{student.part1.Q3.toFixed(2)}</td>
                                                            <td>{student.part1.Q4.toFixed(2)}</td>
                                                            <td>{student.part1.F1.toFixed(2)}</td>
                                                            <td>{student.part1.F2.toFixed(2)}</td>
                                                            <td>{student.part1.F3.toFixed(2)}</td>
                                                            <td>{student.part1.F4.toFixed(2)}</td>
                                                            <td>
                                                                {Object.values(student.part1).reduce((total, mark) => total + mark, 0).toFixed(2)}
                                                            </td>
                                                            <td>{student.part1.A1.toFixed(2)}</td>
                                                            <td>{student.part1.A2.toFixed(2)}</td>
                                                            <td>{student.part1.Q1.toFixed(2)}</td>
                                                            <td>{student.part1.Q2.toFixed(2)}</td>
                                                            <td>{student.part1.M1.toFixed(2)}</td>
                                                            <td>{student.part1.M2.toFixed(2)}</td>
                                                            <td>{student.part1.A3.toFixed(2)}</td>
                                                            <td>{student.part1.A4.toFixed(2)}</td>
                                                            <td>{student.part1.Q3.toFixed(2)}</td>
                                                            <td>{student.part1.Q4.toFixed(2)}</td>
                                                            <td>{student.part1.F1.toFixed(2)}</td>
                                                            <td>{student.part1.F2.toFixed(2)}</td>
                                                            <td>{student.part1.F3.toFixed(2)}</td>
                                                            <td>{student.part1.F4.toFixed(2)}</td>
                                                            <td>
                                                                {Object.values(student.part2).reduce((total, mark) => total + mark, 0).toFixed(2)}
                                                            </td>
                                                        </tr>
                                                    ))
                                                ) : (
                                                    <tr>
                                                        <td colSpan={14}>No students found</td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>

                                    </div>
                                </div>
                            </div>

                        )}
                    </div>
                </div>)}
        </>
    );
}

export default CoodResults
