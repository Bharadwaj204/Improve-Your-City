'use server';
/**
 * @fileOverview A chatbot that answers questions about the status of a complaint.
 *
 * - complaintStatusChatbot - A function that handles the chatbot conversation.
 * - ComplaintStatusChatbotInput - The input type for the complaintStatusChatbot function.
 * - ComplaintStatusChatbotOutput - The return type for the complaintStatusChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { findComplaintById } from '@/services/complaint-service';

const ComplaintStatusChatbotInputSchema = z.object({
  complaintId: z.string().describe('The ID of the complaint to check.'),
});
export type ComplaintStatusChatbotInput = z.infer<typeof ComplaintStatusChatbotInputSchema>;

const ComplaintStatusChatbotOutputSchema = z.object({
  status: z.string().describe('The current status of the complaint.'),
  resolutionNotes: z.string().describe('Any resolution notes for the complaint.'),
});
export type ComplaintStatusChatbotOutput = z.infer<typeof ComplaintStatusChatbotOutputSchema>;

export async function complaintStatusChatbot(input: ComplaintStatusChatbotInput): Promise<ComplaintStatusChatbotOutput> {
  return complaintStatusChatbotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'complaintStatusChatbotPrompt',
  input: {schema: ComplaintStatusChatbotInputSchema},
  output: {schema: ComplaintStatusChatbotOutputSchema},
  prompt: `You are a chatbot that answers questions about the status of a complaint.
  Use the provided complaint ID to look up the complaint in the database and return the status and resolution notes.

  Complaint ID: {{{complaintId}}}
  `,
});

const complaintStatusChatbotFlow = ai.defineFlow(
  {
    name: 'complaintStatusChatbotFlow',
    inputSchema: ComplaintStatusChatbotInputSchema,
    outputSchema: ComplaintStatusChatbotOutputSchema,
  },
  async input => {
    // Call service to fetch complaint by id.
    const complaint = await findComplaintById(input.complaintId);
    if (!complaint) {
      throw new Error(`Complaint with id ${input.complaintId} not found.`);
    }

    // Return the status and resolution notes in the desired format.
    return {
      status: complaint.status,
      resolutionNotes: complaint.resolutionNotes || 'No resolution notes available.',
    };
  }
);
