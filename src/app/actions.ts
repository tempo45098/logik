
'use server';

import { generateTagline } from '@/ai/flows/ai-driven-tagline-generation';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';

const taglineSchema = z.object({
  companyName: z.string().min(1, 'Company name is required.'),
});

export async function handleGenerateTagline(prevState: any, formData: FormData) {
  const validatedFields = taglineSchema.safeParse({
    companyName: formData.get('companyName'),
  });

  if (!validatedFields.success) {
    return {
      data: null,
      error: 'Company name is required.',
    };
  }

  try {
    const result = await generateTagline({ companyName: validatedFields.data.companyName });
    revalidatePath('/');
    return {
      data: result,
      error: null,
    };
  } catch (e) {
    const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
    return {
      data: null,
      error: `An error occurred while generating the tagline: ${errorMessage}`,
    };
  }
}

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().email('Invalid email address.'),
  message: z.string().min(10, 'Message must be at least 10 characters.'),
});

export async function submitContactForm(prevState: any, formData: FormData) {
  const validatedFields = contactSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
    return {
      success: false,
      message: 'Please correct the errors below.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  // In a real application, you would handle the form submission here,
  // e.g., send an email, save to a database, etc.
  console.log('Contact form submitted:', validatedFields.data);

  revalidatePath('/');

  return {
    success: true,
    message: 'Thank you for your message! We will get back to you shortly.',
    errors: null,
  };
}
