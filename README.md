# Facilita Brasil (Dropshipping Store)

Loja completa de dropshipping focada em público brasileiro 30+ vindo do Kwai.

## Stack

- Next.js 14 (App Router) + TypeScript
- TailwindCSS
- PostgreSQL (Supabase) + Prisma
- Zod
- Admin com autenticação simples por senha (`ADMIN_PASSWORD`)
- Deploy preparado para Vercel

## Rodando o projeto

1. Instale dependências:

```bash
npm install
```

2. Copie variáveis de ambiente:

```bash
cp .env.example .env
```

3. Configure `DATABASE_URL` e `ADMIN_PASSWORD` no `.env`.

4. Gere Prisma Client e rode migração:

```bash
npx prisma migrate dev --name init
```

5. Rode o seed inicial (10 produtos):

```bash
npm run prisma:seed
```

6. Inicie o projeto:

```bash
npm run dev
```

## Configuração Supabase (PostgreSQL)

1. Crie um projeto no Supabase.
2. Vá em `Project Settings > Database` e copie a string de conexão PostgreSQL.
3. Use a string como `DATABASE_URL` no `.env`.
4. Execute migração e seed localmente:

```bash
npx prisma migrate dev --name init
npm run prisma:seed
```

## Variáveis de ambiente

Use `.env` com:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE?schema=public"
ADMIN_PASSWORD="troque-esta-senha"
WEBHOOK_SECRET="troque-esta-chave"
NEXT_PUBLIC_BASE_URL="http://localhost:3000"
PAYMENT_PROVIDER="mock"
VIRTUSBANK_PUBLIC_KEY=""
VIRTUSBANK_API_URL="https://api.virtusbank.com"
VIRTUSBANK_CREATE_CHARGE_PATH="/v1/payments/create"
```

## Gateway Virtus Bank

Para usar Virtus Bank:

1. Defina `PAYMENT_PROVIDER="virtusbank"`.
2. Preencha `VIRTUSBANK_PUBLIC_KEY`.
3. Ajuste `VIRTUSBANK_API_URL` e `VIRTUSBANK_CREATE_CHARGE_PATH` conforme sua documentação real.

Arquivo de integração: [`src/lib/payment-gateway.ts`](/Users/boss/Documents/New project/src/lib/payment-gateway.ts)

## Checkout, pagamento e webhook

### Fluxo

1. Checkout cria pedido em `PENDING`.
2. API `POST /api/payments/create` cria cobrança no gateway e retorna:
   - `paymentUrl`
   - `pixQrCode`
   - `transactionId`
3. Página `/pedido/status` atualiza automaticamente consultando `GET /api/orders/status`.
4. Gateway chama `POST /api/webhooks/gateway`.
5. Webhook valida assinatura e atualiza pedido (`PAID`, etc).

### Assinatura do webhook

- Header esperado: `x-gateway-signature` (ou `x-signature`).
- Função: `validateSignature()` em [`src/lib/payment-gateway.ts`](/Users/boss/Documents/New project/src/lib/payment-gateway.ts).
- Troque a lógica para o padrão real do seu gateway.

### Idempotência

- Webhook ignora updates repetidos quando o pedido já estiver no mesmo status.
- Pedido pago repetido retorna `idempotent: true` sem duplicar atualização.

## Testar webhook localmente

Exemplo de payload:

```json
{
  "transactionId": "tx_FB-20260226-1234_1700000000000",
  "status": "paid",
  "provider": "seu-gateway"
}
```

Assinatura HMAC SHA256 do corpo com `WEBHOOK_SECRET`.

Exemplo com `curl`:

```bash
curl -X POST http://localhost:3000/api/webhooks/gateway \
  -H "Content-Type: application/json" \
  -H "x-gateway-signature: SUA_ASSINATURA" \
  -d '{"transactionId":"...","status":"paid","provider":"gateway"}'
```

## Admin

- Acesso: `/admin`
- Login por senha (`ADMIN_PASSWORD`)
- Módulos:
  - `/admin/produtos` (CRUD produtos)
  - `/admin/pedidos` (CRUD status pedidos)
  - `/admin/configuracoes` (WhatsApp, textos da home, urgência, frete mock, cupom)

## Onde alterar WhatsApp e textos

- Via admin: `/admin/configuracoes`
- Diretamente no banco: tabela `SiteSettings`
- Seed padrão: [`prisma/seed.ts`](/Users/boss/Documents/New project/prisma/seed.ts)

## Catálogo inicial (seed)

Categorias:
- Conforto & Dor
- Casa & Limpeza
- Praticidade do Dia a Dia
- Efeito Uau

Produtos:
- 10 produtos focados em utilidade doméstica, dor/conforto e efeito visual para vídeos curtos.

## Imagens placeholder

- Caminho: `public/images/placeholder-*.svg`
- Troca recomendada:
  1. Substitua os arquivos por imagens reais.
  2. Ou altere os campos `images` no admin.

## Deploy na Vercel

1. Suba o projeto no Git.
2. Importe na Vercel.
3. Configure variáveis de ambiente (`DATABASE_URL`, `ADMIN_PASSWORD`, `WEBHOOK_SECRET`, `NEXT_PUBLIC_BASE_URL`).
4. Rode migrações antes de produção:

```bash
npx prisma migrate deploy
npm run prisma:seed
```

5. Deploy.

## Estrutura principal

- App público: [`src/app`](/Users/boss/Documents/New project/src/app)
- APIs: [`src/app/api`](/Users/boss/Documents/New project/src/app/api)
- Componentes: [`src/components`](/Users/boss/Documents/New project/src/components)
- Prisma schema: [`prisma/schema.prisma`](/Users/boss/Documents/New project/prisma/schema.prisma)
- Seed: [`prisma/seed.ts`](/Users/boss/Documents/New project/prisma/seed.ts)
