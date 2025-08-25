export type AttendanceStatus = 'present' | 'absent' | 'late' | 'excused';

export interface Student {
  id: string;
  name: string;
  parentId: string; // e.g. 'parent-001'
  parentName: string;
}

export interface AttendanceRecord {
  studentId: string;
  date: string; // YYYY-MM-DD format
  status: AttendanceStatus;
}
