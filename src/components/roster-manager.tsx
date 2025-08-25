'use client';

import * as React from 'react';
import { students as initialStudents } from '@/lib/data';
import type { Student } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useToast } from '@/hooks/use-toast';
import { Upload, Download, UserPlus, Trash2 } from 'lucide-react';

export function RosterManager() {
  const [students, setStudents] = React.useState<Student[]>(initialStudents);
  const [newStudentName, setNewStudentName] = React.useState('');
  const [newParentName, setNewParentName] = React.useState('');
  const { toast } = useToast();

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (newStudentName.trim() && newParentName.trim()) {
      const newStudent: Student = {
        id: `s${(Math.random() * 1000).toFixed(0).padStart(3, '0')}`,
        name: newStudentName.trim(),
        parentName: newParentName.trim(),
        parentId: `p${(Math.random() * 1000).toFixed(0).padStart(3, '0')}`,
      };
      setStudents([...students, newStudent]);
      setNewStudentName('');
      setNewParentName('');
      toast({
        title: "Student Added",
        description: `${newStudent.name} has been added to the roster.`,
      });
    }
  };
  
  const handleRemoveStudent = (studentId: string) => {
    setStudents(students.filter(s => s.id !== studentId));
     toast({
        title: "Student Removed",
        variant: "destructive",
        description: `A student has been removed from the roster.`,
      });
  }

  const handleImport = () => {
    toast({
      title: 'Feature not implemented',
      description: 'Importing from CSV is a planned feature.',
    });
  };

  const handleExport = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "studentId,studentName,parentId,parentName\n"
      + students.map(s => `${s.id},"${s.name}",${s.parentId},"${s.parentName}"`).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "roster.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast({
        title: "Export Successful",
        description: "Your roster has been downloaded as roster.csv.",
    });
  };


  return (
    <div className="space-y-6">
      <form onSubmit={handleAddStudent} className="flex flex-col sm:flex-row items-end gap-2">
        <div className="flex-grow w-full">
            <label htmlFor="studentName" className="text-sm font-medium">Student Name</label>
            <Input
            id="studentName"
            placeholder="e.g., Jane Doe"
            value={newStudentName}
            onChange={(e) => setNewStudentName(e.target.value)}
            className="w-full"
            />
        </div>
        <div className="flex-grow w-full">
            <label htmlFor="parentName" className="text-sm font-medium">Parent Name</label>
            <Input
            id="parentName"
            placeholder="e.g., John Doe"
            value={newParentName}
            onChange={(e) => setNewParentName(e.target.value)}
            className="w-full"
            />
        </div>
        <Button type="submit" className="w-full sm:w-auto"><UserPlus className="mr-2 h-4 w-4" /> Add Student</Button>
      </form>
      
      <div className="flex gap-2">
        <Button variant="outline" onClick={handleImport}>
          <Upload className="mr-2 h-4 w-4" /> Import CSV
        </Button>
        <Button variant="outline" onClick={handleExport}>
          <Download className="mr-2 h-4 w-4" /> Export CSV
        </Button>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Student Name</TableHead>
              <TableHead>Parent Name</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {students.map((student) => (
              <TableRow key={student.id}>
                <TableCell className="font-medium">{student.name}</TableCell>
                <TableCell>{student.parentName}</TableCell>
                <TableCell className="text-right">
                    <Button variant="ghost" size="icon" onClick={() => handleRemoveStudent(student.id)}>
                        <Trash2 className="h-4 w-4" />
                        <span className="sr-only">Remove</span>
                    </Button>
                </TableCell>
              </TableRow>
            ))}
             {students.length === 0 && (
                <TableRow>
                    <TableCell colSpan={3} className="text-center h-24">No students in roster.</TableCell>
                </TableRow>
             )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
