import { z } from 'zod';

export const signupSchema = z
  .object({
    name: z.string().min(4, 'Nome deve ter pelo menos 4 caracteres'),

    email: z.string().email('Email inválido'),

    password: z
      .string()
      .min(8, 'Senha deve ter pelo menos 8 caracteres')
      .regex(/[a-z]/, 'Deve conter pelo menos uma letra minúscula')
      .regex(/[A-Z]/, 'Deve conter pelo menos uma letra MAIÚSCULA')
      .regex(/[0-9]/, 'Deve conter pelo menos um número')
      .regex(/[^a-zA-Z0-9]/, 'Deve conter pelo menos um caractere especial'),

    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'As senhas não coincidem',
    path: ['confirmPassword'],
  });

export type SignupFormData = z.infer<typeof signupSchema>;

export const signinSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(1, 'Senha é obrigatória'),
});

export type SigninFormData = z.infer<typeof signinSchema>;
