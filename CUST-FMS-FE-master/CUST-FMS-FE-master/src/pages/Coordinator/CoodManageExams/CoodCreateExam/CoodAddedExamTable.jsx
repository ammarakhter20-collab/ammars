import React from 'react'
import AccordionGenericTable from '../../../../TESTING/AccordionTableGeneric'
import { click } from '@testing-library/user-event/dist/click';
import GenAccor from '../../../../Components/Accordians/GenAccor';

const AddedExamTable = (props) => {

const {data, handleScheduleCreation, handleCloAssignment,handleDeleteExam,scheduleData, accordionId} = props;
let serialCounter = 1;

console.log(data, "dataaaaaaaaaaaaaaaaaaaaaaa")
console.log("Checkinggggggg Schedule Daata in Child", scheduleData);

// if(data){ newData = data.map((fields, index) => ({
//     ...fields,
//     index: index+1, 
// }) )}



const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-CA'); // 'en-CA' for the format YYYY-MM-DD
};

  return (
    <div>

        {/* <AccordionGenericTable 
         groupData = {newData}

         accordionId={accordionId}
         tabheading={"Exams"}

         headers = {['Sr no.', 'Term', 'Exam Type', 'Exam Weightage', 'Announced Date', 'ReportDeadline', 'Action', 'Exam', 'Schedule']}

         buttons = {[
            {text: 'AssignCLO',
            click: handleCloAssignment
            

            },
            {
              text: 'Delete',
              click: handleDeleteExam // New Delete button handler
            },
            {text: 'Create Schedule',
            click: handleScheduleCreation

            }
         ]}

         fields = {['index', 'Term', 'ExamType', 'ExamWeightage', 'AnnouncedDate', 'ReportDeadline']}
        
        /> */}


<div id={`accordion-collapse-${accordionId}`} data-accordion="collapse">
            <h2 id={`accordion-collapse-heading-timetable-${accordionId}`}>
              <GenAccor text="Exams" accordionId={accordionId} />
            </h2>
            <div id={`accordion-collapse-body-timetable-${accordionId}`} className="hidden" aria-labelledby={`accordion-collapse-heading-timetable-${accordionId}`}>
              <div className="pt-0 pb-0 border border-b-0 border-gray-200 relative">
                <div className="table-container overflow-x-auto relative">
                 
                  <table className="w-full text-sm text-left rtl:text-center text-black bg-gray-50 dark:text-gray-400 border-collapse border border-gray-300">
                    <thead className="text-xs text-indigo-900 uppercase bg-gray-50">
                      <tr className='border-b text-center'>
                        <th className="px-6 py-3 w-32">Serial no.</th>
                        <th className="px-6 py-3 w-32">Term</th>
                        <th className="px-6 py-3 w-32">Exam Type</th>
                        <th className="px-6 py-3 w-36">Exam Weightage</th>
                        <th className="px-6 py-3 w-36">Announced Date</th>
                        <th className="px-6 py-3 w-36">Report Deadline </th>
                        <th className="px-6 py-3 w-36">Exam</th>
                        <th className="px-6 py-3 w-40">Schedule</th>
                        <th className="px-6 py-3 w-40">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data && data.length > 0 ? (
                        data.map((item, index) => (
                          <tr key={index} className="text-center">
                            <td className="px-6 py-4 font-semibold">{serialCounter++}</td>
                            <td className="px-6 py-4 font-semibold">{item.Term?.sessionTerm}</td>
                            <td className="px-6 py-4 font-semibold">{item.ExamType?.examName}</td>
                            <td className="px-6 py-4 font-semibold">{item.ExamWeightage}</td>
                            <td className="px-6 py-4 font-semibold">{formatDate(item.AnnouncedDate)}</td>
                            <td className="px-6 py-4 font-semibold">{formatDate(item.ReportDeadline)}</td>
                            <td className='px-6 py-4'>
                          {item.CLOForExams ? (
                            <span className='text-gray-500'>CLO Assigned</span>
                          ) : (
                            <button className='underline mx-2' onClick={() => handleCloAssignment(item._id)}>
                              Assign CLO
                            </button>
                          )}
                        </td>
                        <td className='px-6 py-4'>
                        
                            <button className='underline mx-2' onClick={() => handleScheduleCreation(item)}>
                              Create Schedule
                            </button>
                          
                        </td>
                            <td className='px-6 py-4'>
                  <button className='underline mx-2' onClick={() => handleDeleteExam(item._id)}>
                    Delete
                  </button>
                  
              </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="5" className="text-center py-4">Data Not Found</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        
    </div>
  )
}

export default AddedExamTable
