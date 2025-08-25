import { AttendanceTable } from '@/components/attendance-table';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function AttendancePage() {
  return (
    <>
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Attendance</h2>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Class Roster</CardTitle>
          <CardDescription>
            Mark attendance for each student for today's date.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AttendanceTable />
        </CardContent>
      </Card>
    </>
  );
}
