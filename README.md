# 🚀 Mini CRM para Freelancers

Um sistema moderno de CRM (Customer Relationship Management) projetado para freelancers e prestadores de serviços autônomos acompanharem seus clientes desde o primeiro contato até o pagamento final.

Inspirado em interfaces de alto nível como **Linear**, **Vercel** e **Stripe**, o sistema oferece uma experiência fluida com Kanban interativo, métricas de produtividade, acompanhamento financeiro e histórico automático de eventos.

---

## 🎨 Tecnologias Utilizadas

### Frontend
- **React 19** + **TypeScript**
- **Tailwind CSS v4** (Design moderno, dark mode e responsividade)
- **Framer Motion** (Animações e transições suaves)
- **Lucide React** (Ícones minimalistas)
- **Vite 8** (Build ultra-rápido)

### Backend
- **Java 21** + **Spring Boot 3**
- **Spring Data JPA** & **Bean Validation**
- **PostgreSQL 16** (Banco de dados relacional)
- **Flyway** (Gerenciamento e versionamento de migrações SQL)
- **Lombok** (Produtividade e código limpo)
- **Docker & Docker Compose** (Containerização completa da aplicação)

---

## 📸 Demonstração da Interface

![Dashboard & Estatísticas de Clientes](./public/media__1785967446815.png)
*Painel inicial com KPIs, métricas de distribuição por etapa e alertas de prazos de entrega.*

![Quadro Kanban Interativo](./public/media__1785967473383.png)
*Pipeline de Vendas em formato Kanban com suporte a Drag & Drop entre as 5 etapas.*

![Gestão Financeira & Métricas](./public/media__1785967500413.png)
*Aba financeira com faturamento previsto, recebido, valores pendentes e histórico de cobranças.*

![Modal de Cadastro de Cliente](./public/media__1785967521236.png)
*Modal responsivo para inserção rápida de novos leads no pipeline.*

---

## ⚡ Como Executar e Testar a Aplicação

A aplicação possui **2 modos de funcionamento**:

---

### Modo 1: Frontend Autônomo (Sem Backend / Local Storage)
Ideal para testar a interface imediatamente sem precisar de Java ou Docker instalados. A aplicação utiliza uma camada de `LocalStorage` com dados salvos no seu navegador.

1. **Instalar dependências**:
   ```bash
   npm install
   ```

2. **Iniciar o servidor de desenvolvimento**:
   ```bash
   npm run dev
   ```

3. **Acessar no navegador**:
   Abra o endereço exibido no terminal (ex: `http://localhost:5173`).

---

### Modo 2: Aplicação Completa com Backend + PostgreSQL (Docker)
Ideal para rodar a aplicação integrada ao banco de dados relacional e APIs RESTful em Java.

#### Pré-requisitos:
- **Docker Desktop** instalado e em execução.

#### Passos:

1. **Abra o Docker Desktop** no seu computador.
2. Na raiz do projeto (`CRM freelancer`), execute:
   ```bash
   docker compose up --build
   ```
3. O Docker iniciará automaticamente:
   - **PostgreSQL 16** na porta `5432`
   - **API Spring Boot** na porta `8080` (aplicando migrações Flyway automaticamente)
4. Em outro terminal, inicie o frontend:
   ```bash
   npm run dev
   ```
5. Acesse `http://localhost:5173`. O frontend detectará a API e se comunicará com o backend Java.

---

## 📋 Funcionalidades Principais

### 1. Dashboard de Vendas e Produtividade
- Cards superiores com total de clientes, projetos em andamento, valor previsto e valor recebido.
- Gráficos visuais de distribuição por etapa do pipeline (Novo Contato, Negociação, Em Desenvolvimento, Finalizado, Pago).
- Alerta visual do próximo prazo de entrega prestes a vencer.

### 2. Quadro Kanban (Pipeline)
- Arraste e solte (**Drag and Drop**) cards de clientes entre as 5 etapas.
- Transições automáticas: ao mover um cliente para a etapa **💰 Pago**, o sistema registra o recebimento integral do valor do projeto.
- Filtro rápido por nome, empresa ou prioridade (🟢 Baixa, 🟡 Média, 🔴 Alta).

### 3. Painel Lateral de Detalhes (Drawer)
- Clique em qualquer card para abrir o painel com:
  - **Edição cadastral**: Atualização de nome, empresa, e-mail, telefone e prazos.
  - **Gestão financeira**: Registro de pagamentos parciais/totais e método de cobrança (Pix, Cartão, Dinheiro, Transferência).
  - **Notas**: Área de anotações organizadas por data.
  - **Timeline**: Histórico registrado com data e hora de criação, mudanças de etapa e lançamentos financeiros.

### 4. Aba Financeira
- Tabela de recebíveis com busca por cliente/empresa.
- Indicador de faturamento previsto, recebido e saldo pendente.
- Métricas de produtividade freelancer (tempo médio de projeto, maior projeto ativo, etc.).

---

## 🛠️ Arquitetura do Backend Java (Spring Boot)

O backend foi desenvolvido seguindo os princípios de **Clean Code** e **SOLID**:

```
backend/src/main/java/com/freelancer/crm/
├── config/          # JPA Auditing e CORS
├── controller/      # Endpoints REST (GET, POST, PUT, DELETE)
├── service/         # Camada de Regras de Negócio
├── repository/      # Spring Data JPA com queries JPQL
├── entity/          # Entidades (Cliente, Projeto, Pagamento, Nota) + BaseEntity
├── dto/             # DTOs de Request/Response com Bean Validation
├── mapper/          # Mappers para conversão DTO <-> Entity
└── exception/       # GlobalExceptionHandler e respostas de erro padronizadas
```

---

## 📄 Endpoints Principais da API REST

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| `GET` | `/api/dashboard` | Retorna métricas e consolidados do Dashboard |
| `GET` | `/api/clientes` | Lista todos os clientes |
| `GET` | `/api/clientes/buscar-por-nome?nome=` | Busca clientes por nome |
| `POST` | `/api/clientes` | Cria um novo cliente |
| `GET` | `/api/projetos/ativos` | Lista projetos em andamento |
| `GET` | `/api/projetos/finalizados` | Lista projetos concluídos |
| `POST` | `/api/pagamentos` | Registra um pagamento |
| `POST` | `/api/notas` | Adiciona uma nota ao cliente |
