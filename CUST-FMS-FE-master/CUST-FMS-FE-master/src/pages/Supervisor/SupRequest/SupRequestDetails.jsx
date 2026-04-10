import React, { useState, useEffect } from 'react';
import ReportTable from '../SupAssignedExams/SupTablewWthinCard';

const SupRequestDetails = ({ data, DenialClick, ApprovalClick }) => {
  const [isApproved, setIsApproved] = useState(false);
  const [isDenied, setIsDenied] = useState(false);
  const [status, setStatus] = useState();

  console.log("Status", status);

  useEffect(() => {
    if (data.length > 0) {
      setStatus(data[0].request);

      if (data[0].request === "approved") {
        setIsApproved(true);
        setIsDenied(false);
      } else if (data[0].request === "denied") {
        setIsApproved(false);
        setIsDenied(true);
      } else {
        setIsApproved(false);
        setIsDenied(false);
      }
    }

  }, [data]);
  console.log('Status to be checked', data.request)

  const handleApprovalClick = (index) => {
    ApprovalClick(index);
    setIsApproved(true);
  }

  const handleDenialClick = (index) => {
    DenialClick(index);
    setIsDenied(true);
  }

  const newData = data.map(item => ({
    ...item,
    appstatus: isApproved ? 'approved' : (isDenied ? 'denied' : 'pending')
  }));

  const buttons = isApproved || isDenied ? [{ bheading: 'Status', bcolspan: 1 }] : [{ bheading: 'Status', bcolspan: 3 }];

  let fields = isApproved || isDenied ? ['fyp', 'date', 'member', 'file', 'technology', 'appstatus'] : ['fyp', 'date', 'member', 'file', 'technology', ''];

  return (
    <>
      <div className='bg-white w-full h-full rounded-md'>
        <ReportTable
          groupData={newData}
          headers={[
            { text: 'FYP Title', colSpan: 1 },
            { text: 'Date', colSpan: 1 },
            { text: 'Group Members', colSpan: 1 },
            { text: 'File', colSpan: 1 },
            { text: 'Technology', colSpan: 1 },
          ]}
          fields={fields}
          componentid={isApproved || isDenied ? null : 2}
          buttons={buttons}
          handleApprovalClick={handleApprovalClick}
          handleDenialClick={handleDenialClick}
        />
      </div>
    </>
  );
}

export default SupRequestDetails;
