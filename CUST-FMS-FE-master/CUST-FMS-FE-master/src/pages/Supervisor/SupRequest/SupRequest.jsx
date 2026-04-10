import React, { useEffect, useState } from 'react';
import SupervisionRequest from './SupervisionRequest';
import { initFlowbite } from 'flowbite';
import * as Data from '../SupAttendance/SupAttendanceData';
import SupViewRequestDetails from './SupViewRequestDetails';
import SupDenialFeedBack from './SupDenialFeedBack';
import Success from '../../../Components/Banners/Success';
import SupFYPChangeReq from './SupFYPChangeReq';
import SupFYPChangeReqDetails from './SupFYPChangeReqDetails';
import SupUpdatedProject from './SupUpdatedProject';
import LoadingSpinner from '../../../Components/LoadingSpinner/LoadingSpinner';
import { useLocation } from 'react-router-dom';


const SupRequest = () => {
  // const [dataSource, setDataSource] = useState(Data.examGroupData);

  const [showRequestTable, setShowRequestTable] = useState(true);

  const [showFYPChangeReq, setshowFYPChangeReq] = useState(true);

  const [showUpdatedProjDet, setShowUpdatedProjDet] = useState(false);

  const [showFYPChangeReqDetails, setshowFYPChangeReqDetails] = useState(false);

  const [showRequestDetails, setShowRequestDeails] = useState(false);

  // const [isSelectedMembers, setIsSelectedMembers] = useState(null);

  const [isSupSelectedGroup, setIsSupSelectedGroup] = useState(null);

  const [isUpdatedGroupData, setIsUpdatedGroupData] = useState([]);

  const [isFYPChangeSelectedGroup, setIsFYPChangeSelectedGroup] = useState(null);

  // const [feedback, setFeedback] = useState(null);

  const [showFeedback, setShowFeedback] = useState(false);

  const [isSupervisionApproved, setIsSupervisionApproved] = useState(false);

  const [loadingSpinner, setLoadingSpinner] = useState(false);

  const [supRequests, setSupRequests] = useState(null);

  const [reqStatus, setReqStatus] = useState('pending');

  const [requestid, setRequestId] = useState(null);

  const [fypChangeRequests, setFypChangeRequests] = useState(null);





  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const groupId = params.get('id');
  const supId = params.get('supid');
  console.log(groupId, "Gid")

  // const location = useLocation();
  // const idfromdashboard = location.state.id;
  useEffect(() => {
    initFlowbite();
    // Update the selected tab when the component mounts
    const indicator = document.getElementById('scroll-indicator');
    if (indicator) {
      const tabName = 'SupRequest';
      const selectedTab = document.querySelector(`[data-tab="${tabName}"]`);
      const topOffset = selectedTab.offsetTop;
      indicator.style.top = `${topOffset}px`;
    }
  }, []);
  useEffect(() => {
    if (isSupervisionApproved) {
      const timer = setTimeout(() => {
        setIsSupervisionApproved(false);
      }, 3000); // Change to your desired duration in milliseconds

      return () => clearTimeout(timer);
    }
  }, [isSupervisionApproved]);
  const fetchRequests = async () => {
    try {
      setLoadingSpinner(true);
      const nkey = localStorage.getItem('key');
      const token = JSON.parse(nkey);

      const userData = localStorage.getItem('user');
      const parsedUserData = JSON.parse(userData);
      const userId = parsedUserData._id;

      const response = await fetch(`/api/fyp/fyprequests/${userId}`, {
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
      setSupRequests(data);

      // const vari = data;
      console.log("sdgfwefewf", data) // Changed supRequests to data to avoid stale state logging if that was the intent, or just keep it simple. Actually supRequests state won't be updated yet. `data` is correct variable to log.



    } catch (error) {
      console.error('Error fetching Data:', error.message);
    } finally {
      setLoadingSpinner(false);
    }
  };





















  const fetchChangeRequests = async () => {
    try {
      setLoadingSpinner(true);
      const token = localStorage.getItem('key');

      const userData = localStorage.getItem('user');
      const parsedUserData = JSON.parse(userData);
      const userId = parsedUserData._id;
      console.log("User Id pass to check fyp change request", userId);
      const response = await fetch(`/api/fyp/fyp-change-requests/${userId}`, {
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
      console.log("dataaaaaaaaaaaaaaaaaaaa", data);
      setFypChangeRequests(data);


    } catch (error) {
      console.error('Error fetching Data:', error.message);
    } finally {
      setLoadingSpinner(false);
    }
  };

  useEffect(() => {

    fetchRequests();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {

    fetchChangeRequests();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])



  const handleViewClick = (id) => {
    const selectedGroup = supRequests.fypRequests.find(group => group._id === id);
    const newid = selectedGroup._id
    setRequestId(newid);
    setIsSupSelectedGroup(selectedGroup);
    // if (selectedGroup) {
    //   const selectedMembers = selectedGroup.groupMembers.map(member => ({
    //     Name: member.Name,
    //     RegistrationNo: member.RegistrationNo
    //   }));
    //   // setIsSelectedMembers(selectedMembers);
    // }
    setShowRequestTable(false);
    setshowFYPChangeReq(false);
    setShowRequestDeails(true);
  }


  // if(idfromdashboard !== null){
  //   handleViewClick(idfromdashboard)
  // }


  const handleFeedbackClose = () => {
    setShowFeedback(false);
  }
  const handleFeedbackClick = (feedback) => {
    // setFeedback(feedback);
    updateFypRequestStatus(reqStatus, requestid, feedback); // Pass the updated reqStatus
    handleFeedbackClose();
  };


  const updateFypRequestStatus = async (reqStatus, requestid, reqFeedback) => {
    try {
      const token = localStorage.getItem('key');
      console.log(token)
      const response = await fetch(`/api/fyp/updatestatus/${requestid}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ reqStatus, reqFeedback }),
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


  const handleApprovalClick = (index) => {
    const newStatus = 'approved';
    setReqStatus(newStatus);
    setIsSupervisionApproved(true);
    updateFypRequestStatus(newStatus, requestid); // Pass the new status
  };

  const handleDenialClick = (index) => {
    const newStatus = 'rejected';
    setReqStatus(newStatus);
    setShowFeedback(true);
    // Don't call updateFypRequestStatus here, wait for feedback to be provided
  };

  const viewDetailsClickFYPChange = (id) => {
    console.log(fypChangeRequests, "Requests for change")
    const selectedGroup = fypChangeRequests.filteredChangeRequests.find(group => group.fypGroup._id === id);
    console.log('selectted group change check', selectedGroup);

    if (selectedGroup) {
      const selecteddata = {
        _id: selectedGroup.fypGroup._id,
        fypTitle: selectedGroup.fypGroup.topicData.topic,
        category: selectedGroup.fypGroup.topicData.category,
        platform: selectedGroup.fypGroup.selectedPlatform.platformName,
        technology: selectedGroup.fypGroup.selectedTechnology.techName,
        term: selectedGroup.term,
        supervisor: selectedGroup.fypGroup.selectedOption.name,
        description: selectedGroup.fypGroup.topicData.description,
        newTopic: selectedGroup.changeData.topic,
        newTechnology: selectedGroup.changeData.technology,
        newPlatform: selectedGroup.changeData.platform,
        newCategory: selectedGroup.changeData.category,
        newDescription: selectedGroup.changeData.desc,
        changeReq: selectedGroup.changeReq,


      }
      console.log('selected data', selecteddata)
      setIsFYPChangeSelectedGroup(selecteddata);
      // Use selectedMembers as needed
      setshowFYPChangeReqDetails(true);
      setshowFYPChangeReq(false);
      setShowRequestTable(false);

    }

  }

  useEffect(() => {
    if (groupId && fypChangeRequests) {
      viewDetailsClickFYPChange(groupId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (supId && supRequests) {
      handleViewClick(supId)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])


  const handleEditDetailsFYPChange = (updateddata) => {
    const newdata = [{
      fypTitle: updateddata.fypTitle,
      technology: updateddata.technology,
      term: isFYPChangeSelectedGroup.term,
      platform: isFYPChangeSelectedGroup.platform,
      supervisor: isFYPChangeSelectedGroup.supervisor,
      category: isFYPChangeSelectedGroup.category,
    }];

    setIsUpdatedGroupData(newdata);


    //We will call update function here and pass the new data as parameter to the function and call api within to update function

    setShowUpdatedProjDet(true);
    setshowFYPChangeReqDetails(false);
  }
  const handleSimpleClickinUpdatedProjDet = (id) => {
    setShowUpdatedProjDet(false);
    console.log("yeh kya return kia", id)
    viewDetailsClickFYPChange(id);
    setshowFYPChangeReqDetails(true);
  }

  const handleGoBack = () => {
    setshowFYPChangeReq(true)
    setShowRequestTable(true)
    setShowRequestDeails(false)
    setshowFYPChangeReqDetails(false)
    setShowUpdatedProjDet(false)
    setShowFeedback(false)
    setIsSupervisionApproved(false)
  }

  return (
    <>
      {loadingSpinner ? ( // Show loading spinner while loading is true
        <LoadingSpinner />
      ) : (
        <div className='bg-slate-100 w-full h-full'>
          <div className='mx-10 pt-12 flex flex-col gap-3 relative' >
            {/* <h1 className='text-xl font-semibold text-indigo-950 py-5'>See your supervision Request here..</h1> */}
            {(showRequestTable && supRequests) && (
              <div >
                <SupervisionRequest groupData={supRequests} viewButtonClick={handleViewClick} accordionId={1} />
              </div>
            )}
            {showRequestDetails && (
              <div className='relative top-0 left-0 w-full h-full flex justify-center items-center '>
                <SupViewRequestDetails Data={isSupSelectedGroup} accordionId={2} handleApproval={handleApprovalClick} handleDenial={handleDenialClick} handleGoBack={handleGoBack} />
              </div>
            )}
            {showFYPChangeReq && fypChangeRequests && (
              <div >
                <SupFYPChangeReq groupData={fypChangeRequests} accordionId={3} viewDetailsClickFYPChange={viewDetailsClickFYPChange} />
              </div>
            )}
            {showFYPChangeReqDetails && (
              <div className='relative top-0 left-0 w-full h-full flex justify-center items-center '>
                <SupFYPChangeReqDetails data={isFYPChangeSelectedGroup} handleEditDetailsFYPChange={handleEditDetailsFYPChange} handleGoBack={handleGoBack} />
              </div>
            )}
            {showFeedback && (
              <div className='fixed top-5 left-0 w-full h-full flex justify-center items-center bg-black bg-opacity-30'>
                <SupDenialFeedBack onclose={handleFeedbackClose} addFeedbackClick={handleFeedbackClick} handleGoBack={handleGoBack} />
              </div>

            )}
            {showUpdatedProjDet && (
              <div >
                <SupUpdatedProject accordionId={4} groupData={isUpdatedGroupData} handleSimpleClick={handleSimpleClickinUpdatedProjDet} handleGoBack={handleGoBack} />
              </div>
            )}
            <div className='flex justify-center'>
              {isSupervisionApproved && (
                <div className='absolute top-24 w-[50%]'>
                  <Success
                    message={"FYP group approved successfully"}
                    bannerstyle={"bg-green-100 w-full h-full border text-center text-green-700 px-4 py-3 rounded-full"}
                    fontstyle={"block sm:inline font-bold"}
                  />
                </div>
              )}
            </div>

          </div>

        </div>
      )}
    </>
  );
};
export default SupRequest;
