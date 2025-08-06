import React from 'react';
import StudentCard from './studentcard';

function StudentList({ students }) {
  return (
    <div>
      {students.map(student => (
        <StudentCard key={student.id} student={student} />
      ))}
    </div>
  );
}
export default StudentList;