import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AttendanceCharts } from '@/components/attendance-charts';
import { CheckCircle2, XCircle, Clock, FileText } from 'lucide-react';
import { attendanceRecords } from '@/lib/data';

export default function DashboardPage() {
  const today = new Date().toISOString().split('T')[0];
  const todaysRecords = attendanceRecords.filter(
    (record) => record.date === today
  );

  const stats = {
    present: todaysRecords.filter((r) => r.status === 'present').length,
    absent: todaysRecords.filter((r) => r.status === 'absent').length,
    late: todaysRecords.filter((r) => r.status === 'late').length,
    excused: todaysRecords.filter((r) => r.status === 'excused').length,
  };

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Present</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.present}</div>
            <p className="text-xs text-muted-foreground">
              students marked as present today
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Absent</CardTitle>
            <XCircle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.absent}</div>
            <p className="text-xs text-muted-foreground">
              students marked as absent today
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Late</CardTitle>
            <Clock className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.late}</div>
            <p className="text-xs text-muted-foreground">
              students marked as late today
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Excused</CardTitle>
            <FileText className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.excused}</div>
            <p className="text-xs text-muted-foreground">
              students with excused absences
            </p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Weekly Attendance Overview</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <AttendanceCharts />
          </CardContent>
        </Card>
        <Card className="col-span-4 lg:col-span-3">
          <CardHeader>
            <CardTitle>Today's Snapshot</CardTitle>
          </CardHeader>
          <CardContent>
            <AttendanceCharts type="pie" />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
