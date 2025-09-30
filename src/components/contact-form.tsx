'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTransition } from 'react';
import { submitInquiry, type ContactFormValues } from '@/app/actions';
import { contactFormSchema } from '@/lib/validation';
import { useToast } from '@/hooks/use-toast';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Loader2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

const segmentOptions = [
  { value: 'padaria', label: 'Padaria' },
  { value: 'supermercado', label: 'Supermercado' },
  { value: 'buffet/eventos', label: 'Buffet/Eventos' },
  { value: 'confeitaria', label: 'Confeitaria' },
  { value: 'refeitorio', label: 'Refeitório Corporativo' },
  { value: 'outro', label: 'Outro' },
];

const ContactForm = () => {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      company: '',
      cnpj: '',
      email: '',
      phone: '',
      cityState: '',
      message: 'Olá, gostaria de conhecer os produtos da Vitalvo.',
      consent: false,
    },
  });

  const onSubmit = (values: ContactFormValues) => {
    startTransition(async () => {
      const result = await submitInquiry(values);
      if (result.success) {
        toast({
          title: 'Sucesso!',
          description: result.message,
        });
        form.reset();
      } else {
        toast({
          title: 'Erro!',
          description: result.message,
          variant: 'destructive',
        });
      }
    });
  };

  const isFormspreeConfigured = process.env.NEXT_PUBLIC_FORM_ENDPOINT && process.env.NEXT_PUBLIC_FORM_ENDPOINT !== "https://formspree.io/f/SEU_ENDPOINT";

  return (
    <div className="mx-auto mt-12 max-w-xl">
      {!isFormspreeConfigured && (
        <Alert variant="destructive" className="mb-6">
          <AlertTitle>Configuração Pendente</AlertTitle>
          <AlertDescription>
            O envio de formulários está desabilitado. Por favor, configure a variável de ambiente NEXT_PUBLIC_FORM_ENDPOINT.
          </AlertDescription>
        </Alert>
      )}
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nome Completo</FormLabel>
                  <FormControl>
                    <Input placeholder="Seu nome" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="company"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Empresa</FormLabel>
                  <FormControl>
                    <Input placeholder="Nome da sua empresa" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="cnpj"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>CNPJ (Opcional)</FormLabel>
                  <FormControl>
                    <Input placeholder="00.000.000/0000-00" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>E-mail</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="seu@email.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Telefone / WhatsApp</FormLabel>
                  <FormControl>
                    <Input type="tel" placeholder="(00) 00000-0000" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="cityState"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Cidade / UF</FormLabel>
                  <FormControl>
                    <Input placeholder="Ex: Navegantes / SC" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <FormField
            control={form.control}
            name="segment"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Segmento</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione seu segmento de atuação" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {segmentOptions.map(option => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Mensagem</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Sua mensagem..."
                    className="min-h-[120px]"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="consent"
            render={({ field }) => (
              <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <div className="space-y-1 leading-none">
                  <FormLabel>
                    Concordo em receber comunicações da Vitalvo Alimentos.
                  </FormLabel>
                  <FormDescription>
                    Respeitamos sua privacidade. Você pode cancelar a qualquer momento.
                  </FormDescription>
                   <FormMessage />
                </div>
              </FormItem>
            )}
          />
          <Button type="submit" className="w-full" size="lg" disabled={isPending || !isFormspreeConfigured}>
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Enviando...
              </>
            ) : (
              'Quero conhecer os produtos'
            )}
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default ContactForm;
