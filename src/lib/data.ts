import type { Student, AttendanceRecord } from './types';

export const students: Student[] = [
  { id: 's001', name: 'Liam Smith', parentId: 'p001', parentName: 'Olivia Smith' },
  { id: 's002', name: 'Noah Johnson', parentId: 'p002', parentName: 'Emma Johnson' },
  { id: 's003', name: 'Oliver Williams', parentId: 'p003', parentName: 'Ava Williams' },
  { id: 's004', name: 'Elijah Brown', parentId: 'p004', parentName: 'Charlotte Brown' },
  { id: 's005', name: 'James Jones', parentId: 'p005', parentName: 'Sophia Jones' },
  { id: 's006', name: 'William Garcia', parentId: 'p006', parentName: 'Amelia Garcia' },
  { id: 's007', name: 'Benjamin Miller', parentId: 'p007', parentName: 'Isabella Miller' },
  { id: 's008', name: 'Lucas Davis', parentId: 'p008', parentName: 'Mia Davis' },
  { id: 's009', name: 'Henry Rodriguez', parentId: 'p009', parentName: 'Evelyn Rodriguez' },
  { id: 's010', name: 'Theodore Martinez', parentId: 'p010', parentName: 'Harper Martinez' },
];

export let attendanceRecords: AttendanceRecord[] = [];

const today = new Date();
const statuses: AttendanceRecord['status'][] = ['present', 'absent', 'late', 'excused'];

// Generate records for the past 7 days
for (let i = 6; i >= 0; i--) {
  const date = new Date(today);
  date.setDate(today.getDate() - i);
  const dateString = date.toISOString().split('T')[0];

  students.forEach(student => {
    // Make 'absent' and 'late' less frequent
    let status: AttendanceRecord['status'];
    const random = Math.random();
    if (random < 0.85) status = 'present'; // 85% chance of being present
    else if (random < 0.92) status = 'absent'; // 7% chance of being absent
    else if (random < 0.97) status = 'late'; // 5% chance of being late
    else status = 'excused'; // 3% chance of being excused

    // Ensure at least one student is absent today for demo purposes
    if (i === 0 && student.id === 's002') {
      status = 'absent';
    }
     if (i === 0 && student.id === 's003') {
      status = 'absent';
    }
     if (i === 0 && student.id === 's004') {
      status = 'late';
    }

    attendanceRecords.push({
      studentId: student.id,
      date: dateString,
      status: status,
    });
  });
}
