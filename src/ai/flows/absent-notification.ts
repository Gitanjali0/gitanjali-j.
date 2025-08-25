'use server';

/**
 * @fileOverview Automatically generates personalized messages to parents of absent students, taking into account school policy and student data.
 *
 * - generateAbsentNotification - A function that handles the absent notification generation process.
 * - AbsentNotificationInput - The input type for the generateAbsentNotification function.
 * - AbsentNotificationOutput - The return type for the generateAbsentNotification function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AbsentNotificationInputSchema = z.object({
  studentName: z.string().describe('The name of the absent student.'),
  parentName: z.string().describe('The name of the parent or guardian.'),
  date: z.string().describe('The date of the absence (YYYY-MM-DD).'),
  reason: z.string().describe('The reason for the absence, if known.'),
  schoolPolicy: z
    .string()
    .optional()
    .describe('The school policy regarding absences.'),
  schoolLocation: z.string().optional().describe('School Location'),
});
export type AbsentNotificationInput = z.infer<typeof AbsentNotificationInputSchema>;

const AbsentNotificationOutputSchema = z.object({
  message: z.string().describe('The personalized message to the parent.'),
});
export type AbsentNotificationOutput = z.infer<typeof AbsentNotificationOutputSchema>;

export async function generateAbsentNotification(
  input: AbsentNotificationInput
): Promise<AbsentNotificationOutput> {
  return absentNotificationFlow(input);
}

const getSchoolPolicy = ai.defineTool({
  name: 'getSchoolPolicy',
  description:
    'Retrieves the school absence policy based on the school location.',
  inputSchema: z.object({
    schoolLocation: z
      .string()
      .describe('The location of the school (e.g., city, state).'),
  }),
  outputSchema: z.string(),
  async (input) => {
    if (input.schoolLocation?.toLowerCase().includes('examplecity')) {
      return 'ExampleCity School District Policy: Parents must notify the school within 24 hours of the absence.';
    }
    return 'Default School Policy: Please provide a written explanation for the absence upon the student’s return.';
  },
});

const absentNotificationPrompt = ai.definePrompt({
  name: 'absentNotificationPrompt',
  input: {schema: AbsentNotificationInputSchema},
  output: {schema: AbsentNotificationOutputSchema},
  tools: [getSchoolPolicy],
  system: `You are an AI assistant that helps teachers communicate with parents regarding student absences.

  You will generate a personalized message to the parent, considering the student's name, the date of the absence, the reason (if known), and the school's absence policy.

  If schoolPolicy is not provided in the input, use the getSchoolPolicy tool to retrieve it based on the schoolLocation.
  Always include the school policy in the message.
  The message should be professional, concise, and informative.
  `,
  prompt: `Dear {{parentName}},

This is to inform you that {{studentName}} was absent from school on {{date}}.

Reason: {{#if reason}}{{reason}}{{else}}Reason not provided.{{/if}}

School Policy: {{{schoolPolicy}}}

Please ensure that {{studentName}} catches up on any missed work.

Sincerely,
[Teacher's Name]`,
});

const absentNotificationFlow = ai.defineFlow(
  {
    name: 'absentNotificationFlow',
    inputSchema: AbsentNotificationInputSchema,
    outputSchema: AbsentNotificationOutputSchema,
  },
  async input => {
    let schoolPolicy = input.schoolPolicy;

    if (!schoolPolicy && input.schoolLocation) {
      schoolPolicy = await getSchoolPolicy({schoolLocation: input.schoolLocation});
    }

    if (!schoolPolicy) {
        schoolPolicy = await getSchoolPolicy({schoolLocation: ''});
    }

    const {output} = await absentNotificationPrompt({
      ...input,
      schoolPolicy: schoolPolicy,
    });
    return output!;
  }
);
