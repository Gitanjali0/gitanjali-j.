import { NotificationGenerator } from '@/components/notification-generator';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Suspense } from 'react';

export default function NotificationsPage() {
  return (
    <>
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Parent Notifications</h2>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Absence Notification Generator</CardTitle>
          <CardDescription>
            Generate a personalized message to a parent or guardian about a
            student's absence.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Suspense fallback={<div>Loading...</div>}>
            <NotificationGenerator />
          </Suspense>
        </CardContent>
      </Card>
    </>
  );
}
