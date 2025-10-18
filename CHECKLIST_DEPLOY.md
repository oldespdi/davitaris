# ✅ Checklist para Deploy no Render

Use este checklist para garantir que tudo está pronto para o deploy.

## 📋 Antes de Começar

### 1. Conta e Repositório
- [ ] Conta criada no [Render](https://render.com)
- [ ] Conta criada no [GitHub](https://github.com)
- [ ] Repositório criado no GitHub

### 2. Código no GitHub

```bash
# Se ainda não inicializou o Git:
git init

# Adicionar todos os arquivos
git add .

# Fazer commit
git commit -m "Preparar para deploy"

# Criar repositório no GitHub e adicionar remote
git remote add origin https://github.com/SEU_USUARIO/SEU_REPOSITORIO.git

# Enviar código
git branch -M main
git push -u origin main
```

- [ ] Código enviado para o GitHub
- [ ] Branch `main` existe

### 3. Token Pushin Pay

- [ ] Conta criada no [Pushin Pay](https://pushinpay.com.br)
- [ ] Token de produção obtido
- [ ] Token salvo em local seguro (você vai precisar)

---

## 🚀 Durante o Deploy

### 1. Criar Serviço no Render

- [ ] Logado no [Render Dashboard](https://dashboard.render.com)
- [ ] Clicado em "New +" → "Web Service"
- [ ] GitHub conectado ao Render
- [ ] Repositório selecionado

### 2. Configurações Detectadas

O Render deve detectar automaticamente:
- [ ] **Build Command**: `npm install && npm run build`
- [ ] **Start Command**: `npm start`
- [ ] **Environment**: Node
- [ ] **Plan**: Free (ou escolhido)

### 3. Variáveis de Ambiente

Adicionar estas variáveis em **Environment Variables**:

- [ ] `NODE_ENV` = `production`
- [ ] `PORT` = `10000`
- [ ] `PUSHIN_PAY_TOKEN` = `seu_token_real`

⚠️ **IMPORTANTE**: Use o token REAL do Pushin Pay!

### 4. Iniciar Deploy

- [ ] Clicado em "Create Web Service"
- [ ] Deploy iniciou
- [ ] Logs aparecem em tempo real

---

## ✅ Após o Deploy

### 1. Verificar Deploy

- [ ] Deploy completado sem erros
- [ ] Status mostra "Live"
- [ ] URL fornecida pelo Render (ex: `https://tarot-app.onrender.com`)

### 2. Testar Aplicação

Abra a URL e teste:
- [ ] Página inicial carrega corretamente
- [ ] Design e estilos aparecem
- [ ] Navegação funciona
- [ ] Página de leitura de tarô abre
- [ ] Cartas podem ser selecionadas
- [ ] Animações funcionam
- [ ] Página de pagamento abre
- [ ] QR Code PIX é gerado (teste com valor pequeno)

### 3. Testar API

Endpoints funcionando:
- [ ] `/api/tarot/cards` retorna as cartas
- [ ] `/api/tarot/generate-reading` gera leitura
- [ ] `/api/payment/create-pix` cria pagamento

### 4. Logs

- [ ] Sem erros nos logs do Render
- [ ] Server iniciou corretamente
- [ ] Requisições aparecem nos logs

---

## 🔧 Configurações Adicionais (Opcional)

### Domínio Customizado
- [ ] Domínio próprio registrado (ex: `meutaro.com.br`)
- [ ] DNS configurado
- [ ] Domínio adicionado no Render

### Notificações
- [ ] Notificações de deploy configuradas (email/Slack)
- [ ] Alertas de erro ativados

### Auto-Deploy
- [ ] Auto-deploy do GitHub ativado (padrão)
- [ ] Branch correta configurada (`main`)

---

## 🐛 Problemas Comuns

### Build Falha
**Sintomas**: Deploy para com erro durante build
**Verificar**:
- [ ] `package.json` está correto
- [ ] Todas as dependências estão listadas
- [ ] Build funciona localmente (`npm run build`)

### App não Inicia
**Sintomas**: Deploy completa mas app não responde
**Verificar**:
- [ ] `PORT` está configurada como `10000`
- [ ] `NODE_ENV` está `production`
- [ ] `npm start` funciona localmente

### Erro 502/503
**Sintomas**: Página mostra erro de gateway
**Verificar**:
- [ ] Aguardar 30-60 segundos (cold start no plano free)
- [ ] Verificar logs para erros
- [ ] Reiniciar serviço manualmente

### Pagamentos não Funcionam
**Sintomas**: Erro ao gerar PIX
**Verificar**:
- [ ] `PUSHIN_PAY_TOKEN` está correto
- [ ] Token é de produção (não teste)
- [ ] Token tem permissões corretas

---

## 📞 Suporte

### Render
- Documentação: https://render.com/docs
- Status: https://status.render.com
- Suporte: support@render.com

### Pushin Pay
- Documentação: https://pushinpay.com.br/docs
- Suporte: contato@pushinpay.com.br

---

## 🎉 Deploy Completo!

Quando todos os itens estiverem marcados:

- ✅ Aplicação está no ar
- ✅ Testes passaram
- ✅ Sem erros críticos

**Próximos passos:**
1. Compartilhe a URL com usuários
2. Configure domínio customizado (opcional)
3. Monitore logs e performance
4. Faça backups regulares

---

**Dica Pro**: Salve a URL do seu app e as credenciais em local seguro!

URL da Aplicação: `___________________________`

Dashboard Render: `https://dashboard.render.com/web/srv-XXXXX`
