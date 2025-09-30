import { z } from 'zod';

export const contactFormSchema = z.object({
  name: z.string().min(2, { message: 'O nome deve ter pelo menos 2 caracteres.' }),
  company: z.string().min(2, { message: 'O nome da empresa é obrigatório.' }),
  cnpj: z.string().optional(),
  email: z.string().email({ message: 'Por favor, insira um email válido.' }),
  phone: z.string().min(10, { message: 'O telefone deve ter pelo menos 10 dígitos.' }),
  cityState: z.string().min(3, { message: 'Cidade/UF é obrigatório.' }),
  segment: z.enum(['padaria', 'supermercado', 'buffet/eventos', 'confeitaria', 'refeitorio', 'outro'], {
    errorMap: () => ({ message: 'Por favor, selecione um segmento.' }),
  }),
  message: z.string().min(10, { message: 'A mensagem deve ter pelo menos 10 caracteres.' }),
  consent: z.literal(true, {
    errorMap: () => ({ message: 'Você deve concordar com os termos.' }),
  }),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
