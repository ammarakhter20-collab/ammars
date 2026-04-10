import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ExamAssignmentAsSupervisor from './SupExamAssignmentAsSupervisor';
import ExamAssignmentAsExaminer from './SupExamAssignmentAsExaminer';
import SupReportInformation from './SupReportInformation';
import { initFlowbite } from 'flowbite';
import AddMarks from './SupAddMarks';
import SupDenialFeedBack from '../SupRequest/SupDenialFeedBack';
import SupFYPReports from './SupFYPReports';
import ButbgPrimary from '../../../Components/Buttons/ButbgPrimary';
import LoadingSpinner from '../../../Components/LoadingSpinner/LoadingSpinner';

import { baseUrl } from '../../../Components/config/config';

const AssignedExam = () => {
  const [showSupervisor, setShowSupervisor] = useState(true);
  const [showExaminer, setShowExaminer] = useState(true);
  const [showApproveReport, setShowApproveReport] = useState(false);
  const [reportData, setReportData] = useState(null);
  const [showAddMarks, setShowAddMarks] = useState(false);
  const [isSelectedGroup, setIsSelectedGroup] = useState(null);
  const [approvedExamReports, setApprovedReports] = useState(null);
  const [examDataAsSup, setExamDataAsSup] = useState(null);
  const [showDenialFeedback, setShowDenialFeedback] = useState(false);
  const [showFYPReports, setShowFYPReports] = useState(false);
  const [loadingSpinner, setLoadingSpinner] = useState(false);

  const [taskId, setTaskId] = useState(null);
  const [selectedGrpId, setSelectedGrpId] = useState(null);
  const [approvedReportsforExaminer, setApprovedReportsforExaminer] = useState(null);
  const [newExamReports, setNewExamReports] = useState(null);
  const [examDetailsAsSupervisor, setExamDetailsAsSupervisor] = useState(null);
  const [examDetailsAsExaminer, setExamDetailsAsExaminer] = useState(null);
  const [examWeightage, setExamWeightage] = useState(null);
  const [examData, setExamData] = useState(null);
  const [selectedPanelId, setSelectedPanelId] = useState(null);




  const navigate = useNavigate();


  const handleReportClickasSup = (id) => {
    let index = 1;
    // selectedGroup is from the 'As Supervisor' list (FypRegistration/Group data)
    // Note: This group object comes from fetchExamGroupDetails and has reduced fields like fypTitle instead of topicData
    const selectedGroup = examDataAsSup.find(group => group._id === id);

    // Find the exam assignment/report for this group
    // matchedReport must match the groupId of the assignment with the group._id
    // approvedExamReports contains ExamAssignments which have a populated groupId field
    const matchedReport = approvedExamReports && approvedExamReports.length > 0
      ? approvedExamReports.find(r => r.groupId && r.groupId._id.toString() === id)
      : null;

    console.log("Selected Group:", selectedGroup);
    console.log("Matched Report:", matchedReport);

    if (matchedReport) {
      // If we found a report, use its data
      const selection = [{
        serial: index++,
        mainhead: matchedReport.groupId?.topicData?.topic || selectedGroup?.fypTitle || "N/A",
        examdate: matchedReport.dueDate,
        examtype: matchedReport.examTitle,
        fileupload: matchedReport.submitDate || matchedReport.assignedDate,
        file: matchedReport.submitPdf || matchedReport.attachPdf,
        status: matchedReport.reportStatus,
        uploadedby: matchedReport.submitBy?.name || "N/A",
        _id: matchedReport._id,
      }];
      setReportData(selection);
      setNewExamReports([matchedReport]);
      setShowSupervisor(false);
      setShowExaminer(false);
      setShowApproveReport(true);
    } else {
      // If no report found (e.g. status is pending or not fetched)
      // We can't show the report approval screen as it expects data
      // For now, let's just log it and maybe show an alert or just prevent the crash
      console.warn("No approved/submitted report found for this group.");
      alert("No submitted report available for this group yet.");
    }
  }

  const handleReportClickasExm = (id) => {
    let index = 1;
    const selectedGroup = approvedReportsforExaminer.find(report => report._id === id);
    console.log("SelectedGroup 001", selectedGroup)
    if (selectedGroup) {
      const selection = [{
        serial: index++,
        fyp: selectedGroup.fypTitle,
        examdate: selectedGroup.examDate,
        examtype: selectedGroup.examType,
        fileupload: selectedGroup.submitDate,
        file: selectedGroup.submitPdf,
        status: selectedGroup.status,
        uploadedby: selectedGroup.submitBy,

      }];
      setReportData(selection);
    }
    setShowSupervisor(false);
    setShowExaminer(false);
    setShowFYPReports(true);


  }

  const handleMarksClick = (id) => {


    const selectedGroup = examDetailsAsSupervisor.find(group => group._id === id);
    const selectedPanel = selectedGroup.assignedPanel._id
    setSelectedPanelId(selectedPanel)
    const grpId = selectedGroup._id;
    setSelectedGrpId(grpId);

    if (selectedGroup) {
      const selectedMembers = selectedGroup.groupMembers.map(member => ({
        Name: member.name,
        RegistrationNo: member.registrationNumber,
        _id: member._id
      }));
      setIsSelectedGroup(selectedMembers);
      console.log('Selected Group Members:', selectedMembers);
      setTaskId(id);
      setShowAddMarks(true);

    }
  }
  const handleExamMarksClick = (id) => {
    const selectedGroup = examDetailsAsExaminer.find(group => group._id === id);
    const selectedPanel = selectedGroup.assignedPanel._id
    setSelectedPanelId(selectedPanel)
    const grpId = selectedGroup._id;
    setSelectedGrpId(grpId);

    if (selectedGroup) {
      const selectedMembers = selectedGroup.groupMembers.map(member => ({
        Name: member.name,
        RegistrationNo: member.registrationNumber,
        _id: member._id
      }));
      setIsSelectedGroup(selectedMembers);
      console.log('Selected Group Members:', selectedMembers);
      setTaskId(id);
      setShowAddMarks(true);

    }
  }




  const handleAddMarks = async (termId, examId, evaluations, groupId, feedback, panelId) => {

    try {
      setLoadingSpinner(true); // Show loading spinner while processing
      const userData = localStorage.getItem('user');
      const parsedUserData = JSON.parse(userData);
      const examinerId = parsedUserData._id;

      const apiUrl = `${baseUrl}/api/EvaluateExamRoutes/evaluations/${groupId}`;
      const nkey = localStorage.getItem('key');
      const token = JSON.parse(nkey);

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          termId, examId, examinerId, evaluations, groupId, feedback, panelId
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // Handle successful response
        console.log(' Marks Added successfully');
        alert("Marks added successfully!");
        setShowAddMarks(false); // Close the modal on success
      } else {
        console.log('Failed to Add Marks ', data);
        alert(`Failed to add marks: ${data.error || "Unknown error"}`);
      }
    }
    catch (error) {
      console.error('Error Marking :', error);
      alert("Error uploading marks. Please check console.");
      // Handle network errors or other exceptions
    } finally {
      setLoadingSpinner(false); // Hide loading spinner after processing
    }
  }











  const handleDetailsClickAsSup = (id) => {
    console.log(id, "consoled");
    const selectedAssignment = examDetailsAsSupervisor.find(item => item._id === id);
    if (selectedAssignment) {
      // selectedAssignment IS the group object in this context
      navigate(`/SupPrevSupProj?id=${selectedAssignment._id}`);
    } else {
      console.error("Group ID not found for assignment", id);
      alert("Error: Could not find group details.");
    }
  }

  const handleDetailsClickAsExm = (id) => {
    console.log(id, "consoled");
    const selectedAssignment = examDetailsAsExaminer.find(item => item._id === id);
    if (selectedAssignment && selectedAssignment.groupId) {
      const groupId = selectedAssignment.groupId._id;
      navigate(`/SupPrevSupProj?id=${groupId}`);
    } else {
      console.error("Group ID not found for assignment", id);
      alert("Error: Could not find group details.");
    }
  }




  const handleApprovalClick = (id) => {
    const status = "submitted"

    updateReportStatus(status, id)


  }



  const handleDenialClick = (id) => {
    const selectedGroup = examDataAsSup.find(group => group._id === id);
    const groupId = selectedGroup._id
    console.log(id, groupId);
    setSelectedGrpId(groupId)
    setShowDenialFeedback(true);
    setTaskId(id);
  }

  const handleAddMarksClose = () => {
    setShowAddMarks(false);
  }

  const AddMarksAsSup = (evaluations, feedback) => {
    console.log("Check Add Marks", examData)
    let termId
    let examId
    if (examData.schedule && examData.schedule.length > 0) {

      termId = examData.schedule[0].CreatedExam.Term._id
      examId = examData.schedule[0].CreatedExam._id
    }
    else {
      termId = examData.exams[0].Term._id
      examId = examData.exams[0]._id
    }
    handleAddMarks(termId, examId, evaluations, selectedGrpId, feedback, selectedPanelId);
    console.log(evaluations, "feed added", feedback)

  }


  const handleFeedbackClick = (feedback) => {
    const status = "pending"
    console.log(feedback)
    updateReportStatus(status, taskId, feedback, selectedGrpId)

  }


















  const handleFeedbackClose = () => {
    setShowDenialFeedback(false);
  }
  const handleViewClickinExm = () => {

  }


  const handleDownloadClickinExm = (id) => {
    console.log(id, "returned")

  }
  const handleViewClickinSup = (id) => {

    console.log(id, "returned")

  }


  const handleDownloadClickinSup = (id) => {
    console.log(id, "returned")
  }

  const handleGoBack = () => {
    setShowSupervisor(true)
    setShowExaminer(true)
    setShowApproveReport(false)
    setShowAddMarks(false)
    setShowDenialFeedback(false)
    setShowFYPReports(false)
  }



  const updateReportStatus = async (status, examId, feedback, groupId) => {
    try {
      const token = localStorage.getItem('key');
      console.log(token)
      const response = await fetch(`${baseUrl}/api/manageexams/update-report`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ status, examId, feedback, groupId }),
      });

      if (!response.ok) {
        throw new Error('Failed to update status');
      }

      const data = await response.json();
      console.log('Updated request:', data.updatedRequest);
    } catch (error) {
      console.error('Error updating request status:', error.message);
    } finally {
      setLoadingSpinner(false);
    }

  };





  // const fetchAssignedExams = async () => {
  //   try {
  //     setLoadingSpinner(true);
  //     const token = localStorage.getItem('key');
  //     const userData = localStorage.getItem('user');
  //     const parsedUserData = JSON.parse(userData);
  //     const userid = parsedUserData._id;

  //     const response = await fetch(`/api/manageexams/get-exam/${userid}`, {
  //       method: 'GET',
  //       headers: {
  //         'Authorization': `Bearer ${token}`,
  //         'Content-Type': 'application/json'

  //       },
  //     });
  //     if (!response.ok) {
  //       throw new Error('Failed to fetch Data');
  //     }
  //     const data = await response.json();
  //     //Fetched  Data
  //     setExamDataAsSup(data);
  //     console.log(data, 'fetched tasks');

  //   } catch (error) {
  //     console.error('Error fetching Data:', error.message);
  //   } finally {
  //     setLoadingSpinner(false);
  //   }
  // };

  const fetchApprovedExamReports = async () => {
    try {
      setLoadingSpinner(true);
      const token = localStorage.getItem('key');
      const userData = localStorage.getItem('user');
      const parsedUserData = JSON.parse(userData);
      const userid = parsedUserData._id;


      const response = await fetch(`${baseUrl}/api/manageexams/get-approved-exam/${userid}`, {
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
      setApprovedReports(data.examAssignments);
      console.log(data, 'fetched tasks');

    } catch (error) {
      console.error('Error fetching Data:', error.message);
    } finally {
      setLoadingSpinner(false);
    }
  };

  // const fetchApprovedExamReportsforExaminer = async () => {
  //   try {
  //     setLoadingSpinner(true);
  //     const token = localStorage.getItem('key');
  //     const userData = localStorage.getItem('user');
  //     const parsedUserData = JSON.parse(userData);
  //     const userid = parsedUserData._id;
  //     const filter = "approved";

  //     const response = await fetch(`/api/manageexams/get-exam-reports/${userid}`, {
  //       method: 'GET',
  //       headers: {
  //         'Authorization': `Bearer ${token}`,
  //         'Content-Type': 'application/json'

  //       },
  //     });
  //     if (!response.ok) {
  //       throw new Error('Failed to fetch Data');
  //     }
  //     const data = await response.json();
  //     //Fetched  Data
  //     console.log("newdata fetched", data)
  //     const newData = data.examReports.map((reports, index) => ({
  //       _id: reports._id,
  //       groupNo: ++index,
  //       fypTitle: reports.groupId.topicData.topic,
  //       Program: reports.departmentId.departmentName,
  //       supervisor: reports.groupId.selectedOption.name,
  //       examDate: reports.dueDate,
  //       examType: reports.examTitle,
  //       term: reports.termId.sessionTerm,
  //       status: reports.reportStatus,
  //       submitBy: reports.submitBy.name,
  //       submitDate: reports.submitDate,
  //       submitPdf: reports.submitPdf,


  //     }))


  //     setApprovedReportsforExaminer(newData);
  //     console.log(data, 'fetched Reports');

  //   } catch (error) {
  //     console.error('Error fetching Data:', error.message);
  //   } finally {
  //     setLoadingSpinner(false);
  //   }
  // };







  const fetchExamGroupDetails = async () => {
    try {
      setLoadingSpinner(true);
      const nkey = localStorage.getItem('key');
      const token = JSON.parse(nkey);
      const userData = localStorage.getItem('user');
      const parsedUserData = JSON.parse(userData);
      const userid = parsedUserData._id;

      const response = await fetch(`${baseUrl}/api/Exam-Assignments/fyp-Assigned-Exams/${userid}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch Data');
      }

      const data = await response.json();
      console.log("fetchedexamsof", data);

      const SUPExams = data.asSupervisor;
      const ExeExams = data.asExaminer;

      const newExamDetailsAsSupervisor = SUPExams.map((reports, index) => ({
        _id: reports._id,
        groupNo: index + 1,
        fypTitle: reports.topicData?.topic || "N/A",
        members: reports.groupMembers || [],
        supervisor: reports.selectedOption?.name || "N/A",
        Program: reports.groupMembers?.[0]?.program?.programTitle || "N/A",
        term: reports.term?.sessionTerm || "N/A",
        termId: reports.term?._id,
        panelId: reports.assignedPanel?._id


      }));

      const newExamDetailsAsExaminer = ExeExams.map((reports, index) => ({
        _id: reports._id,
        groupNo: index + 1,
        fypTitle: reports.topicData?.topic || "N/A",
        members: reports.groupMembers || [],
        supervisor: reports.selectedOption?.name || "N/A",
        Program: reports.groupMembers?.[0]?.program?.programTitle || "N/A",
        term: reports.term?.sessionTerm || "N/A",
        termId: reports.term?._id,
        panelId: reports.assignedPanel?._id

      }));

      setExamDetailsAsSupervisor(SUPExams);
      setExamDataAsSup(newExamDetailsAsSupervisor)
      setExamDetailsAsExaminer(ExeExams);
      setApprovedReportsforExaminer(newExamDetailsAsExaminer)

      console.log(data, 'fetched Reports');

    } catch (error) {
      console.error('Error fetching Data:', error.message);
    } finally {
      setLoadingSpinner(false);
    }
  };








  const settingExamWeightage = (weightage, exam) => {
    console.log("Weightage", weightage)
    console.log("EXAM DAAAAAAAAAAAAAAAA", exam)
    setExamData(exam);
    setExamWeightage(weightage)
  }






  useEffect(() => {
    // fetchAssignedExams();
    fetchApprovedExamReports();
    // fetchApprovedExamReportsforExaminer();
    //fetchExamDetails();
    fetchExamGroupDetails();




    //fetchCreatedExamDetails();
  }, [])


  // useEffect(() => {}, [examWeightage])






  useEffect(() => {
    initFlowbite();
    const indicator = document.getElementById('scroll-indicator');
    if (indicator) {
      const tabName = 'SupAssignedExam';
      const selectedTab = document.querySelector(`[data-tab="${tabName}"]`);
      const topOffset = selectedTab.offsetTop;
      indicator.style.top = `${topOffset}px`;
    }
  }, []);

  return (
    <>
      {loadingSpinner ? (
        <LoadingSpinner />) :
        (<div>
          <div className='bg-slate-100 w-full h-full'>
            <div className='mx-10 pt-12 flex flex-col gap-3 bg-' >
              <div>
                {showSupervisor && (
                  <div>
                    <ExamAssignmentAsSupervisor
                      accordionId={1}
                      groupData={examDataAsSup}
                      onReportClick={handleReportClickasSup}
                      onMarksClick={handleMarksClick}
                      onDetailsClick={handleDetailsClickAsSup}
                      settingExamWeightage={settingExamWeightage}
                    />
                  </div>
                )}
              </div>
              <div>
                {showExaminer && (
                  <ExamAssignmentAsExaminer
                    accordionId={2}
                    groupData={approvedReportsforExaminer}
                    onDetailsClick={handleDetailsClickAsExm}
                    onMarksClick={handleExamMarksClick}
                    onReportClick={handleReportClickasExm}
                    settingExamWeightage={settingExamWeightage}

                  />
                )}
              </div>
              <div>
                {showApproveReport && approvedExamReports && reportData && (
                  <div className='relative top-0 left-0 w-full h-full justify-center items-center '>
                    <SupReportInformation reportData={reportData} handleApprovalClick={handleApprovalClick} handleDenialClick={handleDenialClick} handledownloadClick={handleDownloadClickinSup} handleviewClick={handleViewClickinSup} approvedreportData={newExamReports} />
                    <div className='flex flex-row justify-end  mt-5'>
                      <ButbgPrimary text="Back" onClick={handleGoBack} />
                    </div>
                  </div>
                )}
                {showFYPReports && (
                  <div className='relative top-0 left-0 w-full h-full justify-center '>
                    <SupFYPReports reportData={reportData} handleViewClick={handleViewClickinExm} downloadClick={handleDownloadClickinExm} />
                    <div className='flex flex-row justify-end  mt-5'>
                      <ButbgPrimary text="Back" onClick={handleGoBack} />
                    </div>
                  </div>
                )}

                {showAddMarks && (
                  <div className='relative top-0 left-0 w-full h-full justify-center '>
                    <AddMarks selectedGroup={isSelectedGroup} onclose={handleAddMarksClose} onAddClick={AddMarksAsSup} examWeightage={examWeightage} examData={examData} />
                  </div>
                )}
                {showDenialFeedback && (
                  <div className='fixed top-5 left-0 w-full h-full flex justify-center items-center bg-black bg-opacity-30'>
                    <SupDenialFeedBack onclose={handleFeedbackClose} addFeedbackClick={handleFeedbackClick} />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>)}
    </>
  );
};

export default AssignedExam;
