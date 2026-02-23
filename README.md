# Next.js SaaS Template

Um template completo e production-ready para aplicações SaaS, construído com as tecnologias mais modernas do ecossistema JavaScript/TypeScript.

## O que é este template?

Este projeto serve como base para qualquer aplicação SaaS que precise de:

- **Autenticação completa** com gerenciamento de sessão e JWT
- **Pagamentos e assinaturas** integrados ao Stripe
- **Banco de dados** com ORM tipado e migrations
- **Proteção de rotas** no middleware e nas APIs
- **UI moderna** com componentes reutilizáveis e design system consistente

A ideia é eliminar as semanas de boilerplate que todo projeto SaaS exige, entregando uma base sólida, bem estruturada e pronta para escalar.

---

## Stack

| Camada | Tecnologia |
|---|---|
| Framework | [Next.js 16](https://nextjs.org/) (App Router) |
| Runtime | [Bun](https://bun.sh/) |
| Linguagem | TypeScript |
| Autenticação | [Better Auth](https://www.better-auth.com/) |
| Pagamentos | [Stripe](https://stripe.com/) via `@better-auth/stripe` |
| Banco de dados | PostgreSQL ([Supabase](https://supabase.com/)) |
| ORM | [Drizzle ORM](https://orm.drizzle.team/) |
| Validação | [Zod](https://zod.dev/) |
| Formulários | [React Hook Form](https://react-hook-form.com/) |
| UI Components | [shadcn/ui](https://ui.shadcn.com/) + [Tailwind CSS v4](https://tailwindcss.com/) |
| Notificações | [Sonner](https://sonner.emilkowal.ski/) |
| JWT | [jose](https://github.com/panva/jose) |

---

## Funcionalidades

### Autenticação
- Cadastro e login com e-mail e senha
- Gerenciamento de sessão via cookies (Better Auth)
- JWT com payload customizado (plano e status da subscription)
- Refresh automático de sessão
- Middleware de proteção de rotas públicas e privadas

### Pagamentos (Stripe)
- Criação automática de customer no Stripe no cadastro
- Página de pricing com planos Basic e Pro
- Checkout via `authClient.subscription.upgrade`
- Webhook handler para atualização automática do status da subscription
- Status da subscription embutido no JWT para verificação sem roundtrip ao banco

### Proteção de APIs
- Classe `AuthGuard` para proteger rotas de API com JWT
- Verificação de subscription ativa nas rotas protegidas
- Padrão reutilizável e extensível para qualquer rota

### UI / Design System
- Componente `Surface` como camada base neutra reutilizável
- Componente `Card` com efeito de profundidade (layers sobrepostos)
- `ChatInput` com design layered pronto para interfaces de AI
- Dashboard com orb animado
- Formulários com validação em tempo real e feedback visual

---

## Estrutura do Projeto

```
src/
├── app/
│   ├── (private)/          # Rotas autenticadas
│   │   └── dashboard/      # Dashboard principal
│   ├── (public)/           # Rotas públicas
│   │   ├── pricing/        # Página de planos e assinatura
│   │   ├── sign-in/        # Login
│   │   └── sign-up/        # Cadastro
│   └── api/
│       ├── auth/[...all]/  # Handler do Better Auth (catch-all)
│       └── protected/      # Exemplo de rota protegida por JWT
├── components/
│   ├── ui/                 # Design system (Button, Card, Input, Surface...)
│   ├── chat-input.tsx      # Componente de input para AI
│   ├── login-form.tsx      # Formulário de login com validação
│   └── signup-form.tsx     # Formulário de cadastro com validação
├── db/
│   ├── index.ts            # Instância do Drizzle ORM
│   └── schema.ts           # Schema completo (auth + stripe + jwt)
├── lib/
│   ├── auth.ts             # Configuração do Better Auth (servidor)
│   ├── auth-client.ts      # Configuração do Better Auth (cliente)
│   ├── verifySession.ts    # AuthGuard class para proteção de APIs
│   └── validations/
│       └── auth.ts         # Schemas Zod de validação
└── middleware.ts            # Middleware Next.js para proteção de rotas
```

---

## Como usar

### 1. Clone e instale as dependências

```bash
git clone git@github.com:joaodadas/SaaS-Template.git
cd SaaS-Template
bun install
```

### 2. Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz:

```env
# Better Auth
BETTER_AUTH_SECRET=seu_secret_aqui
BETTER_AUTH_URL=http://localhost:3000

# Banco de dados (Supabase ou outro PostgreSQL)
DATABASE_URL=postgresql://usuario:senha@host:5432/banco

# Stripe
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_PRICE_ID_BASIC=price_...
STRIPE_PRICE_ID_PRO=price_...
```

### 3. Gere e execute as migrations

```bash
bunx drizzle-kit generate
bunx drizzle-kit migrate
```

### 4. Configure os webhooks do Stripe

No dashboard do Stripe, crie um endpoint apontando para:

```
https://seu-dominio.com/api/auth/stripe/webhook
```

Eventos necessários:
- `customer.subscription.created`
- `customer.subscription.updated`
- `customer.subscription.deleted`
- `checkout.session.completed`

Para desenvolvimento local, use o Stripe CLI:

```bash
stripe listen --forward-to localhost:3000/api/auth/stripe/webhook
```

### 5. Inicie o servidor

```bash
bun dev
```

---

## Fluxo de autenticação e pagamento

```
Cadastro (/sign-up)
    ↓
Stripe Customer criado automaticamente
    ↓
Redirecionado para /pricing
    ↓
Seleciona plano → Stripe Checkout
    ↓
Webhook atualiza subscription no banco
    ↓
Redirecionado para /dashboard
    ↓
Login futuro (/sign-in)
    ↓
JWT gerado com plano e status da subscription
    ↓
/dashboard (se ativo) ou /pricing (se sem plano)
```

---

## Personalização

### Adicionar novos planos

Em `src/lib/auth.ts`, adicione o plano ao array `plans` dentro da configuração do plugin `stripe`:

```ts
plans: [
  { name: 'basic', priceId: process.env.STRIPE_PRICE_ID_BASIC! },
  { name: 'pro',   priceId: process.env.STRIPE_PRICE_ID_PRO! },
  { name: 'enterprise', priceId: process.env.STRIPE_PRICE_ID_ENTERPRISE! }, // novo
]
```

### Proteger uma nova rota de API

```ts
import { AuthGuard } from '@/lib/verifySession';

export async function GET(request: Request) {
  const guard = new AuthGuard(request);
  const auth = await guard.verifySubscription();

  if (!auth.authorized) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  return Response.json({ data: 'conteúdo protegido' });
}
```

---

## Licença

MIT
