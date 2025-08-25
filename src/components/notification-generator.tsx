'use client';

import * as React from 'react';
import { useSearchParams } from 'next/navigation';
import { z } from 'zod';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { students } from '@/lib/data';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { runFlow } from '@genkit-ai/next/client';
import type { AbsentNotificationOutput } from '@/ai/flows/absent-notification';
import { Wand2, Copy } from 'lucide-react';
import { Skeleton } from './ui/skeleton';

const notificationSchema = z.object({
  studentId: z.string().min(1, 'Please select a student.'),
  reason: z.string().optional(),
  schoolLocation: z.string().optional(),
});

type NotificationFormValues = z.infer<typeof notificationSchema>;

export function NotificationGenerator() {
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const [generatedMessage, setGeneratedMessage] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);

  const form = useForm<NotificationFormValues>({
    resolver: zodResolver(notificationSchema),
    defaultValues: {
      studentId: searchParams.get('studentId') || '',
      reason: '',
      schoolLocation: 'ExampleCity, USA',
    },
  });
  
  const selectedStudentId = form.watch('studentId');
  const selectedStudent = React.useMemo(() => 
    students.find(s => s.id === selectedStudentId),
    [selectedStudentId]
  );


  async function onSubmit(data: NotificationFormValues) {
    if (!selectedStudent) return;
    
    setIsLoading(true);
    setGeneratedMessage('');

    try {
      const { message } = await runFlow('absentNotificationFlow', {
        studentName: selectedStudent.name,
        parentName: selectedStudent.parentName,
        date: new Date().toISOString().split('T')[0],
        reason: data.reason || 'Not specified',
        schoolLocation: data.schoolLocation,
      });
      setGeneratedMessage(message);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error generating message',
        description: 'An unexpected error occurred. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }
  
  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedMessage);
    toast({
        title: 'Copied to clipboard!',
    });
  }

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="studentId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Student</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a student" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {students
                      .filter(s => s.id) // Filter out any students without an ID
                      .map((student) => (
                        <SelectItem key={student.id} value={student.id}>
                          {student.name}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          {selectedStudent && (
             <div className="space-y-2 rounded-md border border-dashed p-4">
              <p className="text-sm font-medium">Parent/Guardian: {selectedStudent.parentName}</p>
              <p className="text-sm text-muted-foreground">A notification will be drafted for this person.</p>
            </div>
          )}

          <FormField
            control={form.control}
            name="reason"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Reason for Absence (Optional)</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Doctor's appointment" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="schoolLocation"
            render={({ field }) => (
              <FormItem>
                <FormLabel>School Location (for Policy)</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., ExampleCity, USA" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" disabled={isLoading || !selectedStudent}>
            <Wand2 className="mr-2 h-4 w-4" />
            {isLoading ? 'Generating...' : 'Generate Message'}
          </Button>
        </form>
      </Form>
      <div className="space-y-4">
        <Label htmlFor="generatedMessage">Generated Message</Label>
        <div className="relative">
            {isLoading ? (
                <div className="space-y-2">
                    <Skeleton className="h-24 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                </div>
            ) : (
                <>
                 <Textarea
                    id="generatedMessage"
                    value={generatedMessage}
                    readOnly
                    placeholder="AI-generated message will appear here..."
                    className="h-64 resize-none"
                    />
                    {generatedMessage && (
                        <Button variant="ghost" size="icon" className="absolute top-2 right-2" onClick={copyToClipboard}>
                            <Copy className="h-4 w-4" />
                        </Button>
                    )}
                </>
            )}
        </div>
      </div>
    </div>
  );
}
