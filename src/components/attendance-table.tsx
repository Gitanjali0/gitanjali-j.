'use client';

import * as React from 'react';
import { students, attendanceRecords as initialRecords } from '@/lib/data';
import type { AttendanceRecord, AttendanceStatus, Student } from '@/lib/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, XCircle, Clock, FileText, ChevronDown, Bell } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

type StudentWithAttendance = Student & { status: AttendanceStatus };

const statusMap: Record<
  AttendanceStatus,
  { label: string; icon: React.ElementType; color: string }
> = {
  present: { label: 'Present', icon: CheckCircle2, color: 'bg-green-500' },
  absent: { label: 'Absent', icon: XCircle, color: 'bg-red-500' },
  late: { label: 'Late', icon: Clock, color: 'bg-yellow-500' },
  excused: { label: 'Excused', icon: FileText, color: 'bg-blue-500' },
};

export function AttendanceTable() {
  const [attendance, setAttendance] = React.useState<AttendanceRecord[]>(initialRecords);
  const today = new Date().toISOString().split('T')[0];

  const getStatusForStudent = (studentId: string): AttendanceStatus => {
    const record = attendance.find(
      (r) => r.studentId === studentId && r.date === today
    );
    return record ? record.status : 'present';
  };

  const studentsWithStatus: StudentWithAttendance[] = students.map(
    (student) => ({
      ...student,
      status: getStatusForStudent(student.id),
    })
  );

  const handleStatusChange = (studentId: string, newStatus: AttendanceStatus) => {
    setAttendance((prev) => {
      const existingRecordIndex = prev.findIndex(
        (r) => r.studentId === studentId && r.date === today
      );
      if (existingRecordIndex > -1) {
        const updatedRecords = [...prev];
        updatedRecords[existingRecordIndex].status = newStatus;
        return updatedRecords;
      } else {
        return [...prev, { studentId, date: today, status: newStatus }];
      }
    });
  };

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Student</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {studentsWithStatus.map((student) => {
            const statusInfo = statusMap[student.status];
            return (
              <TableRow key={student.id}>
                <TableCell className="font-medium">{student.name}</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" className="capitalize w-32 justify-between">
                        <span className="flex items-center gap-2">
                          <statusInfo.icon className={cn("h-4 w-4", statusInfo.color.replace('bg-', 'text-'))} />
                          {student.status}
                        </span>
                        <ChevronDown className="h-4 w-4 opacity-50" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      {Object.entries(statusMap).map(([status, {label, icon: Icon}]) => (
                        <DropdownMenuItem
                          key={status}
                          onSelect={() => handleStatusChange(student.id, status as AttendanceStatus)}
                        >
                          <Icon className="mr-2 h-4 w-4" />
                          <span>{label}</span>
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
                <TableCell className="text-right">
                  {student.status === 'absent' && (
                    <Button asChild variant="ghost" size="sm">
                      <Link href={`/notifications?studentId=${student.id}`}>
                        <Bell className="mr-2 h-4 w-4" />
                        Notify Parent
                      </Link>
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
