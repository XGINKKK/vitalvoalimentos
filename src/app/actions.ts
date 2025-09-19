'use server';

import { prioritizeLead } from '@/ai/flows/prioritize-leads-with-ai-scoring';
import { contactFormSchema, type ContactFormValues } from '@/lib/validation';

export type { ContactFormValues };

export async function submitInquiry(data: ContactFormValues) {
  // Validate data on the server side before processing
  const validationResult = contactFormSchema.safeParse(data);
  if (!validationResult.success) {
    console.error('Server-side validation failed:', validationResult.error.flatten());
    return { success: false, message: 'Dados inválidos. Por favor, verifique o formulário.' };
  }
  
  try {
    const leadScore = await prioritizeLead({
      segment: data.segment,
      message: data.message,
    });
    console.log('AI Lead Score:', leadScore);

    const formspreeEndpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

    if (!formspreeEndpoint || formspreeEndpoint === "https://formspree.io/f/SEU_ENDPOINT") {
      console.warn('NEXT_PUBLIC_FORM_ENDPOINT is not set. Skipping form submission.');
      // Simulate success if endpoint is not configured for demo purposes
      await new Promise(resolve => setTimeout(resolve, 1000));
      return { success: true, message: 'Formulário enviado com sucesso! (Simulado)' };
    }

    const response = await fetch(formspreeEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...data, leadScore }),
    });

    if (!response.ok) {
        const errorData = await response.json();
        console.error("Formspree error:", errorData);
        throw new Error('Falha ao enviar formulário para o Formspree.');
    }

    return { success: true, message: 'Proposta enviada com sucesso! Em breve, nosso time entrará em contato.' };
  } catch (error) {
    console.error('Submission error:', error);
    return { success: false, message: 'Ocorreu um erro. Por favor, tente novamente ou entre em contato via WhatsApp.' };
  }
}
