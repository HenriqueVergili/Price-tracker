# 🎮 Game Price Tracker & Recommendation Engine

Uma aplicação Fullstack completa para busca e rastreamento de preços de jogos, alertas automatizados por e-mail e motor inteligente de recomendação baseado em afinidade de tags e gêneros.

---

## 🛠️ Tecnologias Utilizadas

* **Frontend:** React 18, Vite, Tailwind CSS, Lucide Icons, Axios, Custom Hooks.
* **Backend:** Node.js, Express, Mongoose (MongoDB).
* **Integrações & Utilitários:** 
  * [RAWG.io API](https://rawg.io/apidocs) para catálogo de jogos e metadados.
  * `node-cron` para agendamento diário de verificação de preços.
  * `nodemailer` para envio de notificações por e-mail com fallback para Ethereal.

---

## 📁 Estrutura do Projeto

```text
price-tracker/
├── server/                    # Backend (Node.js + Express + Mongoose)
│   ├── src/
│   │   ├── config/            # Banco de dados e variáveis de ambiente
│   │   ├── models/            # Schemas Mongoose (User, Game, PriceAlert)
│   │   ├── services/          # RawgService, RecommendationService, EmailService, PriceCheckService
│   │   ├── controllers/       # Handlers HTTP
│   │   ├── routes/            # Rotas da API (/api/games, /api/alerts, /api/recommendations)
│   │   ├── jobs/              # Agendador Cron (priceCron.js)
│   │   ├── middlewares/       # Error Handler e Validações
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
│
└── client/                    # Frontend (React + Vite + Tailwind)
    ├── src/
    │   ├── api/               # Cliente HTTP Axios centralizado
    │   ├── components/        # GameCard, SearchBar, PriceAlertModal, Header
    │   ├── hooks/             # useGames, usePriceAlerts, useRecommendations
    │   ├── pages/             # HomePage, WishlistPage, RecommendationsPage
    │   ├── App.jsx
    │   └── index.css
    ├── vite.config.js
    ├── tailwind.config.js
    └── package.json
```

---

## 🚀 Como Executar o Projeto

### 1. Pré-requisitos
* Node.js (v18+)
* MongoDB rodando localmente (`mongodb://localhost:27017`) ou uma URI do MongoDB Atlas.
* Chave de API gratuita da RAWG.io (obtenha em [rawg.io/apidocs](https://rawg.io/apidocs)).

---

### 2. Configuração do Backend (`server`)

1. Acesse a pasta `server`:
   ```bash
   cd server
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Crie o arquivo `.env` baseado no `.env.example`:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/price_tracker
   RAWG_API_KEY=sua_chave_rawg_aqui
   CLIENT_URL=http://localhost:5173

   # Configurações de E-mail (Opcional - caso omitido, usará Ethereal automaticamente)
   EMAIL_HOST=smtp.ethereal.email
   EMAIL_PORT=587
   EMAIL_USER=
   EMAIL_PASS=
   EMAIL_FROM="Game Price Tracker" <alerts@pricetracker.com>
   ```
4. Inicie o servidor em modo desenvolvimento:
   ```bash
   npm run dev
   ```
   *Servidor rodará em:* `http://localhost:5000`

---

### 3. Configuração do Frontend (`client`)

1. Em outro terminal, acesse a pasta `client`:
   ```bash
   cd client
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Inicie o servidor de desenvolvimento do Vite:
   ```bash
   npm run dev
   ```
   *Frontend abrirá em:* `http://localhost:5173`

---

## 🎯 Funcionalidades Principais

1. **Busca e Exibição de Jogos:**
   * Pesquisa com debounce na RAWG API.
   * Caching inteligente no MongoDB para persistência de tags.

2. **Favoritos e Alertas de Preço (Target Price):**
   * Configuração de preço alvo com atalhos de desconto (-10%, -20%, -30%, -50%).
   * Monitoramento diário com `node-cron`.
   * Botão na interface para **Disparar Cron Manual** para testar alertas instantaneamente.
   * Envio de e-mails em HTML rico via `nodemailer`.

3. **Motor de Recomendação Baseado em Tags:**
   * Algoritmo de afinidade ponderada (Gêneros: peso 2, Tags: peso 1, Rating: peso 0.5).
   * Painel de visualização com as Top Tags e Top Gêneros do usuário.
   * Sugestões ranqueadas em tempo real conforme você adiciona ou remove favoritos.
