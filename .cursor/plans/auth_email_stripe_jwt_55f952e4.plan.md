---
name: Auth Email Stripe JWT
overview: Implementar autenticação completa com email/senha, JWT e Stripe subscriptions usando Better Auth, incluindo páginas de login e registro estilizadas com shadcn/ui.
todos:
  - id: env
    content: Configurar variáveis de ambiente (.env)
    status: pending
  - id: schema
    content: Adicionar tabelas do Stripe ao schema
    status: pending
  - id: auth-client
    content: Configurar JWT no auth-client
    status: pending
  - id: middleware
    content: Implementar validação JWT no middleware
    status: pending
  - id: shadcn
    content: Adicionar componentes shadcn/ui necessários
    status: pending
  - id: sign-in
    content: Criar página de Sign-In com formulário
    status: pending
  - id: register
    content: Criar página de Register com formulário
    status: pending
  - id: migrate
    content: Rodar migrações do banco
    status: pending
isProject: false
---

# Autenticação Email + Stripe + JWT com Better Auth

## Arquitetura

```mermaid
flowchart TB
    subgraph client [Cliente]
        SignIn[Página Sign-In]
        Register[Página Register]
        AuthClient[auth-client.ts]
    end
    
    subgraph server [Servidor]
        AuthAPI[API /api/auth]
        AuthTS[auth.ts]
        Middleware[middleware.ts]
    end
    
    subgraph external [Externos]
        DB[(Supabase)]
        StripeAPI[Stripe API]
    end
    
    SignIn --> AuthClient
    Register --> AuthClient
    AuthClient --> AuthAPI
    AuthAPI --> AuthTS
    AuthTS --> DB
    AuthTS --> StripeAPI
    Middleware --> AuthTS
```



## 1. Configurar variáveis de ambiente

Adicionar no `[.env](.env)`:

- `BETTER_AUTH_SECRET` - Gerar um secret seguro
- `STRIPE_WEBHOOK_SECRET` - Obter do Stripe Dashboard

## 2. Adicionar tabelas do Stripe ao schema

Atualizar `[src/db/schema.ts](src/db/schema.ts)` com:

- Tabela `subscription` (id, plan, status, userId, stripeCustomerId, etc.)
- Relação com tabela `user`

## 3. Configurar JWT no auth-client

Atualizar `[src/lib/auth-client.ts](src/lib/auth-client.ts)` para incluir o plugin JWT do cliente.

## 4. Melhorar middleware com validação JWT

Atualizar `[src/middleware.ts](src/middleware.ts)` para:

- Validar token JWT usando `jose`
- Verificar expiração
- Remover cookie e redirecionar se inválido

## 5. Criar página de Sign-In

Criar `[src/app/(public)/sign-in/page.tsx](src/app/(public)`/sign-in/page.tsx) com:

- Formulário de email/senha usando shadcn/ui
- Integração com `signIn.email()` do auth-client
- Feedback de erros
- Link para registro

## 6. Criar página de Register

Criar `[src/app/(public)/register/page.tsx](src/app/(public)`/register/page.tsx) com:

- Formulário de nome, email, senha
- Integração com `signUp.email()` do auth-client
- Feedback de erros
- Link para login

## 7. Instalar dependências necessárias

- `jose` - Para validação JWT no middleware

## 8. Rodar migrações

Executar `npx drizzle-kit generate` e `npx drizzle-kit migrate` para criar as tabelas no banco.

## Arquivos que serão modificados/criados


| Arquivo                              | Ação                        |
| ------------------------------------ | --------------------------- |
| `.env`                               | Adicionar secrets           |
| `src/db/schema.ts`                   | Adicionar tabelas Stripe    |
| `src/lib/auth-client.ts`             | Adicionar plugin JWT        |
| `src/middleware.ts`                  | Validação JWT               |
| `src/app/(public)/sign-in/page.tsx`  | Criar (renomear de sing-in) |
| `src/app/(public)/register/page.tsx` | Criar                       |
| `src/components/ui/input.tsx`        | Criar (shadcn)              |
| `src/components/ui/label.tsx`        | Criar (shadcn)              |
| `src/components/ui/card.tsx`         | Criar (shadcn)              |


