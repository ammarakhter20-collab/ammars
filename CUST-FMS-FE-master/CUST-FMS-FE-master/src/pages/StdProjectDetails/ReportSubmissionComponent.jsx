import React, { useEffect, useState } from 'react';
import { Accordion, Button } from 'flowbite-react';
import ButbgPrimary from '../../Components/Buttons/ButbgPrimary'; // Assuming you have this button component
import GenAccor from '../../Components/Accordians/GenAccor';
import LoadingSpinner from '../../Components/LoadingSpinner/LoadingSpinner';
import { Navigate } from 'react-router-dom';
import axios from 'axios';

const ReportSubmissionComponent = ({ accordionId, onGoBack, createdExam, ReportInst }) => {
  const [fypTitle, setFypTitle] = useState('');
  const [examName, setExamName] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [ExamType, setExamType] = useState('');
 
  const [isLoading, setIsLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [fypData, setFypData] = useState(null);
  const [currentUser, setCurrentUser] = useState('');

  useEffect(() => {
    // Fetch FypData from local storage
    const fetchedFypData = JSON.parse(localStorage.getItem('FYPData'));
    setFypData(fetchedFypData);
    const fetchedUserData = JSON.parse(localStorage.getItem('user'));
    setCurrentUser(fetchedUserData);
  }, []);

useEffect(() => {
  console.log("Checking Exam Type", createdExam.ExamType);
 setExamType(createdExam && createdExam.ExamType._id);
}, [])

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toISOString().split('T')[0];
  };
  
  
  // useEffect(() => {
  //   fetchCreatedExamReport();
  // }, []);

  

//   const handleSubmit = async (event) => {
//     event.preventDefault();
//     // Handle form submission logic here
//     console.log('Submitted:', { fypTitle, examName, dueDate, selectedFile });
//     console.log("checking submitted file", selectedFile);
//     const user = JSON.parse(localStorage.getItem('user'))
//     const userId = user._id;
//     const fyp = JSON.parse(localStorage.getItem('FYPData'))
//     const fypId = fyp._id;
//     console.log("Checking FYP Group ID", fypId);
//     console.log("Checking user Id", userId);
//     const formData = new FormData();
//     formData.append('submitReportPdf', selectedFile);
//     console.log("Checking submitPdf inside handle submit", selectedFile);
//     formData.append('SubmittedBy', userId);
//     formData.append('FYPGroup', fypData._id);
//     formData.append('Exam', ExamType);
//     formData.append('FYPGroup', fypId);

//     try {
//       setIsLoading(true);
//       const token = JSON.parse(localStorage.getItem('key'));

//       // Send POST request to updateTaskAssignment endpoint with the uploaded file
//       const response = await axios.post('/api/StudentReport/UploadStudReport', formData, {
//         headers: {
//           'Content-Type': 'multipart/form-data',
//           Authorization: `Bearer ${token}` // Assuming 'token' is defined
//         }
//       });

//       // console.log("Checking responseeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee", response);

//       // console.log('File upload response:', response);

//       // Handle success response
//       // For example, you can display a success message to the user
//       if(response.status === 201){
//          console.log("Yes Report Submitted Successfully");
//         ReportInst();
          
//       }
//     } catch (error) {
//       // Handle error
//       console.error('Error uploading file:', error);
//       // Display an error message to the user
//       alert('Error uploading Report.');
//     } finally {
//       setIsLoading(false);
    
//   };
// }
//   console.log("Checking Created Exam", createdExam);

const checkReportExist = async (groupId, examId) => {
  try {
    const token = JSON.parse(localStorage.getItem('key'));
    const response = await axios.get(`/api/reports/check/${groupId}/${examId}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    return response.data.exists;
  } catch (error) {
    console.error('Error checking report existence:', error);
    return false;
  }
};

const handleSubmit = async (event) => {
  event.preventDefault();
  console.log('Submitted:', { fypTitle, examName, dueDate, selectedFile });
  console.log("Checking submitted file", selectedFile);
  const user = JSON.parse(localStorage.getItem('user'));
  const userId = user._id;
  const fyp = JSON.parse(localStorage.getItem('FYPData'));
  const fypId = fyp._id;
  console.log("Checking FYP Group ID", fypId);
  console.log("Checking user Id", userId);
  const formData = new FormData();
  formData.append('submitReportPdf', selectedFile);
  console.log("Checking submitPdf inside handle submit", selectedFile);
  formData.append('SubmittedBy', userId);
  formData.append('FYPGroup', fypData._id);
  formData.append('Exam', ExamType);

  try {
    setIsLoading(true);
    const token = JSON.parse(localStorage.getItem('key'));

    const reportExists = await checkReportExist(fypId, ExamType);
    if (reportExists) {
      console.log('Report already exists, overwriting...');
      // If the report exists, update it
      const response = await axios.put('/api/StudentReport/UpdateStudReport', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`
        }
      });
      if (response.status === 200) {
        console.log("Yes Report Updated Successfully");
        ReportInst();
      }
    } else {
      // If the report does not exist, create a new one
      const response = await axios.post('/api/StudentReport/UploadStudReport', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`
        }
      });
      if (response.status === 201) {
        console.log("Yes Report Submitted Successfully");
        ReportInst();
      }
    }
  } catch (error) {
    console.error('Error uploading file:', error);
    alert('Error uploading Report.');
  } finally {
    setIsLoading(false);
    window.location.reload();
  }
};

console.log("Checking Created Exam", createdExam);

  return (
    <>
      {isLoading ? (
        <LoadingSpinner />
      ) : (
        <div className='mx-16 mt-10'>
          <div id={`accordion-collapse-${accordionId}`} data-accordion="collapse" className={`mt-14 `}>
            <h2 id={`accordion-collapse-heading-timetable-${accordionId}`}>
              <GenAccor text="Report Submission" accordionId={accordionId} />
            </h2>

            <div id={`accordion-collapse-body-timetable-${accordionId}`} className={`transition-opacity duration-300 ease-in-out`} aria-labelledby={`accordion-collapse-heading-timetable-${accordionId}`}>
              <div className="pt-0 pb-0 border border-b-0 border-gray-200 relative">
               
                <div className="table-container overflow-x-auto relative">
                  <div className='bg-white text-sm'>
                    <form onSubmit={handleSubmit}>
                      <div className='mx-5 pt-5'>
                        <div className='flex flex-row gap-3'>
                          <p className='text-base font-semibold mt'>FYP Title: </p>
                          <p className='text-base'> {fypData && fypData.topicData.topic} </p>
                        </div>
                        <div className='flex flex-row gap-3 mt-2'>
                          <p className='text-base font-semibold '>Exam Name:  </p>
                          <p className='text-base'>{createdExam && createdExam.ExamType.examName}</p>
                        </div>
                        <div className='flex flex-row gap-3 mt-2'>
                          <p className='text-base font-semibold'>Due Date:  </p>
                          <p className='text-base '>{createdExam && formatDate(createdExam.ReportDeadline)}</p>
                        </div>
                      </div>

                      <div className='mx-5 pt-2'>
                        <label className="block mb-2 text-base text-gray-700 font-semibold">
                          Choose File:
                        </label>
                        <input
                          type="file"
                          onChange={(e) => setSelectedFile(e.target.files[0])}
                          className="w-96 p-2 border border-gray-300 rounded-md"
                        />
                      </div>
                      <div className='flex flex-row justify-end mt-5 pb-5 mx-5'>
                        <button type="submit" className="bg-primary hover:bg-secondary text-white py-3 px-10 rounded">
                          Submit
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ReportSubmissionComponent;
