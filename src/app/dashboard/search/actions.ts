'use server';

import { intelligentContentSearch } from '@/ai/flows/intelligent-content-search';
import { MOCK_COLLEGES } from '@/lib/mock-data';
import { z } from 'zod';

const searchSchema = z.object({
  query: z.string().min(3, "Query must be at least 3 characters long."),
  collegeId: z.string().min(1, "College ID is required."),
});

type SearchState = {
  answer?: string;
  error?: string;
};

export async function searchAction(
  prevState: SearchState,
  formData: FormData
): Promise<SearchState> {
  const validatedFields = searchSchema.safeParse({
    query: formData.get('query'),
    collegeId: formData.get('collegeId'),
  });

  if (!validatedFields.success) {
    return { error: validatedFields.error.errors.map(e => e.message).join(', ') };
  }
  
  const { query, collegeId } = validatedFields.data;
  
  const college = MOCK_COLLEGES.find(c => c.id === collegeId);
  if (!college) {
    return { error: 'College data not found.' };
  }

  try {
    const result = await intelligentContentSearch({
      query: query,
      collegeData: college.data,
    });
    return { answer: result.answer };
  } catch (e) {
    console.error(e);
    return { error: 'Failed to get an answer from the AI. Please try again.' };
  }
}
