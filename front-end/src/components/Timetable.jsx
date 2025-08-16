import React, { useEffect, useState } from 'react';
import '../aaset/CSS/Timetable.css';

export default function Timetable() {
  const [classes, setClasses] = useState([]);
  const [sections, setSections] = useState([]);
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSection, setSelectedSection] = useState('');
  const [showBox, setShowBox] = useState(false);
  const [clickedData, setClickedData] = useState('');

  const [showperiodBox, setShowperiodBox] = useState(false)
  const [clickperiodData,setClickperiodData] = useState('')
  const [formData, setFormData] = useState({ subject: '', teacher: '' });

  const [addperioddata, setAddperioddata] =useState({

    Monday: [
      { period: 1, subject: 'Math', teacher: 'Mr. Sharma', start_time: '09:00', end_time:  '09:30' },
      { period: 2, subject: 'Science', teacher: 'Mrs. Verma', start_time: '09:30',end_time: '10:00' },
    ],
    Tuesday: [
      { period: 1, subject: 'English', teacher: 'Ms. Gupta', start_time: '09:00',end_time: '09:30' },
      { period: 2, subject: 'History', teacher: 'Mr. Rao',start_time: '09:30',end_time: '10:00' },
    ],
    Wednesday: [
      { period: 1, subject: 'Geography', teacher: 'Mr. Patel',start_time: '09:00', end_time:  '09:30' },
      { period: 2, subject: 'Art', teacher: 'Ms. Kumar',start_time: '09:30',end_time: '10:00' },
    ],
    Thursday: [
      { period: 1, subject: 'Hindi', teacher: 'Mr. Desai', start_time: '09:00', end_time:  '09:30' },
      { period: 2, subject: 'Math', teacher: 'Ms. Joshi',  start_time: '09:30',end_time: '10:00' },
    ],
    Friday: [
      { period: 1, subject: 'Science', teacher: 'Mr. Singh', start_time: '09:00', end_time:  '09:30' },
      { period: 2, subject: 'Computer', teacher: 'Mr. Choudhury', start_time: '09:30',end_time: '10:00'},
    ]


  })
    

 
  const handleAddClick = (item) => {
    setClickedData(item)
    setShowBox(true);
  };

  
  const handleAddPeriodClick = (day) => {
    console.log(day); 
    setClickperiodData(day)
    setShowperiodBox(true);
  };
  const formatTime = (timeStr) => {
    const [hour, minute] = timeStr.split(':');
    const h = parseInt(hour);
    const suffix = h >= 12 ? 'PM' : 'AM';
    const hour12 = h % 12 || 12;
    return `${hour12}:${minute} ${suffix}`;
  };
  

  // Static data for classes
  const allClasses = [
    { id: '0', name: 'LKG' },
    { id: '1', name: 'UKG' },
    { id: '2', name: '1st' },
    { id: '3', name: '2nd' },
    { id: '4', name: '3rd' },
    { id: '5', name: '4th' },
    { id: '6', name: '5th' },
    { id: '7', name: '6th' },
    { id: '8', name: '7th' },
    { id: '9', name: '8th' },
    { id: '10', name: '9th' },
    { id: '11', name: '10th' },
    { id: '12', name: '11th' },
    { id: '13', name: '12th' }
  ];

  const subjectList = [
    { id: 1, name: "Math" },
    { id: 2, name: "Science" },
    { id: 3, name: "English" },
    { id: 4, name: "History" },
    { id: 5, name: "Geography" },
    { id: 6, name: "Art" },
    { id: 7, name: "Hindi" },
    { id: 8, name: "Computer" },
  ];
  
  const teacherList = [
    { id: 1, name: "Mr. Sharma" },
    { id: 2, name: "Mrs. Verma" },
    { id: 3, name: "Ms. Gupta" },
    { id: 4, name: "Mr. Rao" },
    { id: 5, name: "Mr. Patel" },
    { id: 6, name: "Ms. Kumar" },
    { id: 7, name: "Mr. Desai" },
    { id: 8, name: "Ms. Joshi" },
    { id: 9, name: "Mr. Singh" },
    { id: 10, name: "Mr. Choudhury" },
  ];
  
  

  // Static data for sections based on class
  const sectionsData = {
    'LKG': [
      { id: 'A', name: 'A' },
      { id: 'B', name: 'B' },
    ],
    'UKG': [
      { id: 'A', name: 'A' },
      { id: 'B', name: 'B' },
    ],
    '1st': [
      { id: 'A', name: 'A' },
      { id: 'B', name: 'B' },
    ],
    '2nd': [
      { id: 'A', name: 'A' },
      { id: 'B', name: 'B' },
    ],
    '3rd': [
      { id: 'A', name: 'A' },
      { id: 'B', name: 'B' },
    ],
    '4th': [
      { id: 'A', name: 'A' },
      { id: 'B', name: 'B' },
    ],
    '5th': [
      { id: 'A', name: 'A' },
      { id: 'B', name: 'B' },
    ],
    '6th': [
      { id: 'A', name: 'A' },
      { id: 'B', name: 'B' },
    ],
    '7th': [
      { id: 'A', name: 'A' },
      { id: 'B', name: 'B' },
    ],
    '8th': [
      { id: 'A', name: 'A' },
      { id: 'B', name: 'B' },
    ],
    '9th': [
      { id: 'A', name: 'A' },
      { id: 'B', name: 'B' },
    ],
    '10th': [
      { id: 'A', name: 'A' },
      { id: 'B', name: 'B' },
    ],
    '11th': [
      { id: 'A', name: 'A' },
      { id: 'B', name: 'B' },
    ],
    '12th': [
      { id: 'A', name: 'A' },
      { id: 'B', name: 'B' },
    ],
  };
  

  // Timetable data
  const timetableData = {
    Monday: [
      { period: 1, subject: 'Math', teacher: 'Mr. Sharma', start_time: '09:00', end_time:  '09:30' },
      { period: 2, subject: 'Science', teacher: 'Mrs. Verma', start_time: '09:30',end_time: '10:00' },
    ],
    Tuesday: [
      { period: 1, subject: 'English', teacher: 'Ms. Gupta', start_time: '09:00',end_time: '09:30' },
      { period: 2, subject: 'History', teacher: 'Mr. Rao',start_time: '09:30',end_time: '10:00' },
    ],
    Wednesday: [
      { period: 1, subject: 'Geography', teacher: 'Mr. Patel',start_time: '09:00', end_time:  '09:30' },
      { period: 2, subject: 'Art', teacher: 'Ms. Kumar',start_time: '09:30',end_time: '10:00' },
    ],
    Thursday: [
      { period: 1, subject: 'Hindi', teacher: 'Mr. Desai', start_time: '09:00', end_time:  '09:30' },
      { period: 2, subject: 'Math', teacher: 'Ms. Joshi',  start_time: '09:30',end_time: '10:00' },
    ],
    Friday: [
      { period: 1, subject: 'Science', teacher: 'Mr. Singh', start_time: '09:00', end_time:  '09:30' },
      { period: 2, subject: 'Computer', teacher: 'Mr. Choudhury', start_time: '09:30',end_time: '10:00'},
    ],
  };
 
  useEffect(() => {
    setClasses(allClasses);
  }, []);

   
  useEffect(() => {
    if (selectedClass) {
      setSections(sectionsData[selectedClass]);
    }
  }, [selectedClass]);

  return (
    <div className="container">
      <div className="select-row">
        {/* Class Select */}
        <div className="select-col">
          <p>Class</p>
          <select value={selectedClass} onChange={e => setSelectedClass(e.target.value)}>
            <option value="">Select Class</option>
            {classes.map(cls => (
              <option key={cls.id} value={cls.name}>
                {cls.name}
              </option>
            ))}
          </select>
        </div>

        {/* Section Select */}
        <div className="select-col">
          <p>Select Section</p>
          <select value={selectedSection} onChange={e => setSelectedSection(e.target.value)}>
            <option value="">Select Section</option>
            {sections.map(section => (
              <option key={section.id} value={section.id}>
                {section.name}
              </option>
            ))}
          </select>
        </div>

        {/* Period Select */}
        <div className="select-col">
          <p>Select Period</p>
          <select>
            <option value="">Select Period</option>
            <option value="1">Period 1</option>
            <option value="2">Period 2</option>
            <option value="3">Period 3</option>
            <option value="4">Period 4</option>
            <option value="5">Period 5</option>
          </select>
        </div>
      </div>

      {/* Timetable Display */}
      {selectedClass && selectedSection && (
  <div className="timetable">
    <h3>{selectedClass} - Section {selectedSection} Timetable</h3>
    <div className="table-container">
      <table className="responsive-table">
      <thead>
  <tr>
    <th>Day / Period</th>
    {addperioddata.Monday.map((period, index) => (
      <th key={index}>
        Period {period.period}<br />
        {formatTime(period.start_time)} - {formatTime(period.end_time)}
      </th>
    ))}
    <th>Add Period</th>
  </tr>
</thead>
<tbody>
  {Object.keys(addperioddata).map((day) => (
    <tr key={day}>
      <td><strong>{day}</strong></td>
      {addperioddata[day].map((item, index) => (
        <td key={index}>
          <div><strong>{item.subject}</strong></div>
          <div>{item.teacher}</div>
          
          <button onClick={() => handleAddClick(item)}>Update</button>
        </td>
      ))}
      <td>
        <button
          style={{
            backgroundColor: '#4CAF50',
            color: 'white',
            border: 'none',
            padding: '5px 10px',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '16px',
          }}
          onClick={() => handleAddPeriodClick(day)}   
        >
          +
        </button>
      </td>
    </tr>
  ))}
</tbody>

      </table>
     
    </div>
  </div>
)}
 {showBox && clickedData && (
  <div className="modal-overlay">
    <div className="modal">
      <h3>Edit Timetable Entry</h3>
      <p><strong>Subject:</strong></p>
      <select
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
      >
         <option value="">Select Subject</option>
            {subjectList.map((item, index) => (
              <option key={index} value={item.name}>
                {item.name}
              </option>
            ))}
                      
        </select>
        <p><strong>Teacher:</strong></p>
        <select
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
        >
                      <option value="">Select Teacher</option>
            {teacherList.map((item, index) => (
              <option key={index} value={item.name}>
                {item.name}
              </option>
            ))}
          
        </select>
      

       
      
      <button
      

      >Confirm</button>
      
      <button onClick={() => setShowBox(false)}>Cencel</button>
    </div>
  </div>
)}

{showperiodBox && clickperiodData && (
  <div className="period-overlay">
    <div className="period">
      <h2>Add Period </h2>
      <p><strong>Subject:</strong></p>
      <select  value={formData.subject}
        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}>

          <option value=""> Select Subject.</option>
          {subjectList.map((item, index)=>(
             <option key={index} value={item.name}>
              {item.name}
             </option>
          ))

          }

      </select>
      <p><strong>Teacher:</strong></p>
      <select value={formData.teacher}
        onChange={(e) => setFormData({ ...formData, teacher: e.target.value })}>
          <option value=''>select Teacher:</option>
          {teacherList.map((item,index)=>(
             <option key={index} value={item.name}>
              {item.name}
             </option>
          ))

          }

      </select>
      <button  
      onClick={() => {
        if (!formData.subject || !formData.teacher) {
          alert("Please select subject and teacher");
          return;
        }
      
        const newPeriod = {
          period: addperioddata[clickperiodData].length + 1,
          subject: formData.subject,
          teacher: formData.teacher,
          start_time: '10:00',  
          end_time: '10:30',    
        };
      
        setAddperioddata(prev => ({
          ...prev,
          [clickperiodData]: [...prev[clickperiodData], newPeriod]
        }));
      
       
        setShowperiodBox(false);
      }}

      >Confirm</button>
      <button onClick={()=>setShowperiodBox(false)}>Cencel</button>
    </div>
  </div>

)}



    </div>
  );
}
