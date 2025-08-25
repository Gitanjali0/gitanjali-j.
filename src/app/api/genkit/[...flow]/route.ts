import { createNextHandler } from '@genkit-ai/next';
import '@/ai/flows/absent-notification';

export const { GET, POST } = createNextHandler();
