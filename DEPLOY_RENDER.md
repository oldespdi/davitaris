# 🚀 Guia de Deploy no Render

Este guia mostra como fazer deploy da sua aplicação de Tarô no Render.

## 📋 Pré-requisitos

1. **Conta no Render**: Crie gratuitamente em [render.com](https://render.com)
2. **Repositório no GitHub**: Seu código precisa estar no GitHub
3. **Token Pushin Pay**: Para o sistema de pagamentos

---

## 🔧 Passo 1: Preparar o Repositório

### 1.1 Criar Repositório no GitHub

```bash
# No seu terminal local, inicialize o Git (se ainda não fez)
git init

# Adicione todos os arquivos
git add .

# Faça o commit
git commit -m "Preparar para deploy no Render"

# Crie um repositório no GitHub e conecte
git remote add origin https://github.com/seu-usuario/seu-repositorio.git
git branch -M main
git push -u origin main
```

### 1.2 Verificar Arquivos Necessários

Certifique-se de que estes arquivos existem:
- ✅ `render.yaml` - Configuração do Render
- ✅ `package.json` - Com scripts `build` e `start`
- ✅ `.env.example` - Exemplo de variáveis de ambiente

---

## 🌐 Passo 2: Criar Serviço no Render

### 2.1 Conectar GitHub

1. Acesse [dashboard.render.com](https://dashboard.render.com)
2. Clique em **"New +"** → **"Web Service"**
3. Conecte sua conta do GitHub
4. Selecione o repositório do projeto

### 2.2 Configuração Automática

O Render vai detectar automaticamente o arquivo `render.yaml` e preencher:

- **Name**: `tarot-app` (pode mudar)
- **Environment**: `Node`
- **Build Command**: `npm install && npm run build`
- **Start Command**: `npm start`
- **Plan**: `Free` (ou escolha outro)

### 2.3 Configurar Variáveis de Ambiente

Na seção **Environment Variables**, adicione:

| Key | Value |
|-----|-------|
| `NODE_ENV` | `production` |
| `PORT` | `10000` |
| `PUSHIN_PAY_TOKEN` | `seu_token_real_aqui` |

⚠️ **IMPORTANTE**: Substitua `seu_token_real_aqui` pelo token real do Pushin Pay!

Para obter o token:
- Acesse [pushinpay.com.br](https://pushinpay.com.br)
- Faça login na sua conta
- Navegue até API/Configurações
- Copie seu token de produção

---

## 🚀 Passo 3: Deploy

1. Clique em **"Create Web Service"**
2. O Render vai:
   - ⏳ Clonar seu repositório
   - 📦 Instalar dependências (`npm install`)
   - 🔨 Fazer build (`npm run build`)
   - ✅ Iniciar o servidor (`npm start`)

**Tempo estimado**: 3-5 minutos

---

## ✅ Passo 4: Verificar Deploy

### 4.1 Logs

Durante o deploy, acompanhe os logs em tempo real:
- Procure por mensagens de erro
- Verifique se o build foi concluído
- Confirme que o servidor iniciou

### 4.2 Testar Aplicação

Após o deploy bem-sucedido:

1. O Render fornecerá uma URL: `https://tarot-app.onrender.com` (ou similar)
2. Clique na URL para abrir
3. Teste a aplicação:
   - ✅ Página inicial carrega
   - ✅ Navegação funciona
   - ✅ Leitura de tarô funciona
   - ✅ Pagamento PIX funciona

---

## 🔄 Atualizações Automáticas

**Boa notícia**: Cada vez que você fizer `git push` para a branch `main`, o Render fará deploy automático!

```bash
# Fazer alterações no código
git add .
git commit -m "Atualização da aplicação"
git push origin main

# O Render detecta e faz deploy automaticamente! 🎉
```

---

## ⚙️ Configurações Avançadas (Opcional)

### Domínio Customizado

1. No painel do Render, vá em **Settings**
2. Seção **Custom Domain**
3. Adicione seu domínio (ex: `meutaro.com.br`)
4. Configure DNS conforme instruções

### Banco de Dados PostgreSQL

⚠️ **Nota**: Atualmente a app usa armazenamento em memória (dados são perdidos ao reiniciar)

Para usar banco de dados persistente:

1. No Render dashboard, crie um **PostgreSQL Database**
2. Copie a `DATABASE_URL`
3. Adicione às variáveis de ambiente do serviço
4. Atualize o código para usar o banco (instruções separadas)

### Variáveis de Ambiente Adicionais

Se precisar adicionar mais variáveis:

1. Vá em **Environment** → **Environment Variables**
2. Clique em **Add Environment Variable**
3. Adicione a chave e valor
4. Clique em **Save Changes**
5. O serviço reiniciará automaticamente

---

## 🐛 Solução de Problemas

### Build Falha

**Erro**: `npm install` falha
- **Solução**: Verifique se `package.json` está correto
- Teste localmente: `npm install && npm run build`

### Aplicação não inicia

**Erro**: Server timeout
- **Solução**: Verifique se a porta está correta (`PORT=10000`)
- Verifique logs para erros de inicialização

### Erro 502/503

**Erro**: Bad Gateway
- **Solução**: Aguarde alguns segundos (serviço gratuito pode ter cold start)
- Se persistir, verifique logs

### Pagamentos não funcionam

**Erro**: API Pushin Pay retorna erro
- **Solução**: Verifique se `PUSHIN_PAY_TOKEN` está configurado corretamente
- Teste o token diretamente na API do Pushin Pay

---

## 💰 Planos e Custos

### Free Plan (Gratuito)
- ✅ 750 horas/mês
- ✅ HTTPS automático
- ✅ Auto-deploy do GitHub
- ⚠️ Pode adormecer após inatividade (cold start ~30 segundos)
- ⚠️ Dados em memória são perdidos ao reiniciar

### Starter Plan ($7/mês)
- ✅ Sem cold starts
- ✅ Mais recursos
- ✅ Melhor performance

---

## 📚 Recursos Úteis

- [Documentação do Render](https://render.com/docs)
- [Render Node.js Guide](https://render.com/docs/deploy-node-express-app)
- [Pushin Pay API Docs](https://pushinpay.com.br/docs)

---

## ✅ Checklist Final

Antes de fazer deploy, confirme:

- [ ] Código está no GitHub
- [ ] `render.yaml` existe e está correto
- [ ] Token do Pushin Pay está pronto
- [ ] Scripts `build` e `start` funcionam localmente
- [ ] Variáveis de ambiente configuradas no Render
- [ ] Testou a aplicação após deploy

---

🎉 **Parabéns!** Sua aplicação de Tarô está no ar!

Se tiver problemas, verifique os logs no dashboard do Render ou revise este guia.
