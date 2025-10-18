# 🔮 Aplicação de Leitura de Tarô

Aplicação web full-stack para leituras de tarô com sistema de pagamentos via PIX.

## 🌟 Funcionalidades

- ✨ Interface interativa de leitura de tarô
- 🃏 Sistema de embaralhamento e seleção de cartas
- 💰 Pagamentos via PIX (integração Pushin Pay)
- 📱 Design responsivo e moderno
- 🎨 Animações suaves com Framer Motion
- 🌙 Tema místico com paleta de cores personalizada

## 🛠️ Tecnologias

### Frontend
- React 18 + TypeScript
- Vite (build tool)
- Shadcn UI + Radix UI
- TailwindCSS
- Framer Motion
- Wouter (routing)
- TanStack Query

### Backend
- Node.js + Express
- TypeScript (ESM)
- Drizzle ORM
- Zod (validação)

## 🚀 Deploy

### Render (Recomendado)

Consulte o guia completo: [DEPLOY_RENDER.md](./DEPLOY_RENDER.md)

**Resumo rápido:**
1. Conecte seu repositório GitHub ao Render
2. Configure as variáveis de ambiente
3. Deploy automático! 🎉

### Outras Plataformas

O projeto também é compatível com:
- Railway
- DigitalOcean App Platform
- Vercel (requer adaptação para serverless)

## 💻 Desenvolvimento Local

```bash
# Instalar dependências
npm install

# Configurar variáveis de ambiente
cp .env.example .env
# Edite .env e adicione seu PUSHIN_PAY_TOKEN

# Executar em modo desenvolvimento
npm run dev

# Build para produção
npm run build

# Executar versão de produção
npm start
```

## 📝 Variáveis de Ambiente

Crie um arquivo `.env` baseado em `.env.example`:

```env
NODE_ENV=production
PORT=10000
PUSHIN_PAY_TOKEN=seu_token_aqui
```

## 📦 Scripts Disponíveis

- `npm run dev` - Inicia servidor de desenvolvimento
- `npm run build` - Build para produção
- `npm start` - Inicia servidor de produção
- `npm run check` - Verifica tipos TypeScript

## 🔐 API Endpoints

### Tarô
- `POST /api/tarot/generate-reading` - Gera nova leitura
- `POST /api/tarot/save-reading` - Salva leitura completa
- `GET /api/tarot/readings/:sessionId` - Busca leituras por sessão
- `GET /api/tarot/cards` - Lista todas as cartas

### Pagamentos
- `POST /api/payment/create-pix` - Cria cobrança PIX
- `GET /api/payment/check-status/:sessionId` - Verifica status do pagamento
- `POST /api/payment/webhook` - Webhook Pushin Pay

## 📄 Licença

MIT

---

Desenvolvido com ❤️ e ✨ magia
