import { RosterManager } from '@/components/roster-manager';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function RosterPage() {
  return (
    <>
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Roster Management</h2>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Class Roster</CardTitle>
          <CardDescription>
            Add, import, or export your student roster.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <RosterManager />
        </CardContent>
      </Card>
    </>
  );
}
