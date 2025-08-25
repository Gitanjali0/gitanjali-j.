'use client';

import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  ChartContainer,
  ChartTooltipContent,
  ChartTooltip,
} from '@/components/ui/chart';
import { attendanceRecords } from '@/lib/data';

const statusColors = {
  present: 'hsl(var(--chart-1))',
  absent: 'hsl(var(--chart-4))',
  late: 'hsl(var(--chart-3))',
  excused: 'hsl(var(--chart-2))',
};

export function AttendanceCharts({ type = 'bar' }: { type?: 'bar' | 'pie' }) {
  if (type === 'bar') {
    const weeklyData = Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - i);
      return d.toISOString().split('T')[0];
    })
      .map((date) => ({
        date,
        day: new Date(date).toLocaleDateString('en-US', { weekday: 'short' }),
        present: attendanceRecords.filter(
          (r) => r.date === date && r.status === 'present'
        ).length,
        absent: attendanceRecords.filter(
          (r) => r.date === date && r.status === 'absent'
        ).length,
        late: attendanceRecords.filter(
          (r) => r.date === date && r.status === 'late'
        ).length,
      }))
      .reverse();
    
    const chartConfig = {
      present: { label: 'Present', color: 'hsl(var(--chart-1))' },
      absent: { label: 'Absent', color: 'hsl(var(--chart-4))' },
      late: { label: 'Late', color: 'hsl(var(--chart-3))' },
    };

    return (
      <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={weeklyData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="day"
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `${value}`}
            />
            <Tooltip
              cursor={{ fill: 'hsl(var(--muted))' }}
              content={<ChartTooltipContent />}
            />
            <Bar dataKey="present" fill="var(--color-present)" radius={[4, 4, 0, 0]} />
            <Bar dataKey="absent" fill="var(--color-absent)" radius={[4, 4, 0, 0]} />
            <Bar dataKey="late" fill="var(--color-late)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartContainer>
    );
  }

  if (type === 'pie') {
    const today = new Date().toISOString().split('T')[0];
    const todaysRecords = attendanceRecords.filter(
      (record) => record.date === today
    );
    const pieData = [
      { name: 'Present', value: todaysRecords.filter(r => r.status === 'present').length, fill: statusColors.present },
      { name: 'Absent', value: todaysRecords.filter(r => r.status === 'absent').length, fill: statusColors.absent },
      { name: 'Late', value: todaysRecords.filter(r => r.status === 'late').length, fill: statusColors.late },
      { name: 'Excused', value: todaysRecords.filter(r => r.status === 'excused').length, fill: statusColors.excused },
    ].filter(d => d.value > 0);
    
    const chartConfig = {
        value: { label: 'Students' },
        ...pieData.reduce((acc, cur) => ({...acc, [cur.name.toLowerCase()]: {label: cur.name, color: cur.fill}}), {}),
    };


    return (
      <ChartContainer
        config={chartConfig}
        className="mx-auto aspect-square max-h-[350px]"
      >
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Tooltip content={<ChartTooltipContent nameKey="name" />} />
            <Pie
              data={pieData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={120}
              innerRadius={60}
              labelLine={false}
              label={({
                cx,
                cy,
                midAngle,
                innerRadius,
                outerRadius,
                value,
                index,
              }) => {
                const RADIAN = Math.PI / 180;
                const radius =
                  25 + innerRadius + (outerRadius - innerRadius);
                const x = cx + radius * Math.cos(-midAngle * RADIAN);
                const y = cy + radius * Math.sin(-midAngle * RADIAN);

                return (
                  <text
                    x={x}
                    y={y}
                    fill="#888888"
                    textAnchor={x > cx ? 'start' : 'end'}
                    dominantBaseline="central"
                    className="text-xs"
                  >
                    {pieData[index].name} ({value})
                  </text>
                );
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </ChartContainer>
    );
  }

  return null;
}
