# Relatório Resumido do Projeto CRM Freelancer

## Visão Geral

Este projeto é um CRM para freelancers e prestadores de serviço, com foco em acompanhar clientes, projetos, pagamentos, notas e progresso comercial em um fluxo simples e visual.

O sistema foi pensado para funcionar em dois cenários:

- `Modo Local`, usando `localStorage` no navegador.
- `Modo API`, usando backend Spring Boot + PostgreSQL via Docker.

Isso permite testar a interface rapidamente sem dependências externas e, ao mesmo tempo, usar persistência real quando o backend estiver ativo.

## Stack Principal

### Frontend

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Lucide React para ícones

### Backend

- Java 21
- Spring Boot 3
- Spring Web
- Spring Data JPA
- Bean Validation
- Flyway
- PostgreSQL

## Arquitetura Geral

O backend segue uma arquitetura em camadas:

- `controller`: expõe rotas REST.
- `service`: concentra regras de negócio.
- `repository`: acessa o banco com JPA.
- `entity`: representa o modelo de dados.
- `dto`: separa o contrato de entrada e saída.
- `mapper`: converte entre DTOs e entities.
- `exception`: padroniza erros da API.

O frontend segue uma arquitetura orientada a componentes:

- `App.tsx` coordena estado global e navegação.
- `components/` concentra UI por responsabilidade.
- `services/storageService.ts` centraliza acesso a dados locais e remotos.
- `types/` define os contratos usados pela interface.

## Entidades Principais do Domínio

### Cliente

Representa o relacionamento com a pessoa ou empresa atendida.

Campos principais:

- nome
- empresa
- e-mail
- telefone
- projetos associados
- notas associadas

### Projeto

Representa o trabalho executado para o cliente.

Campos principais:

- nome
- valor
- data de início
- prazo de entrega
- prioridade
- status
- observações
- cliente vinculado

### Pagamento

Registra valores recebidos para um projeto.

Campos principais:

- valor
- data do pagamento
- forma de pagamento
- projeto vinculado

### Nota

Registra observações textuais ligadas ao cliente.

### TimelineEvent

Registra eventos do histórico do cliente, como:

- criação
- edição
- mudança de etapa
- atualização financeira
- inclusão de nota

## Funções Principais do Backend

### `ClienteService`

- lista clientes
- busca por ID
- cria cliente
- atualiza cliente
- remove cliente
- busca por nome e empresa

### `ProjetoService`

- lista projetos
- busca por status
- busca por prioridade
- cria projeto vinculado a cliente
- atualiza projeto
- atualiza status
- atualiza dados financeiros
- remove projeto

### `PagamentoService`

- lista pagamentos por projeto
- registra pagamento
- remove pagamento

### `NotaService`

- lista notas por cliente
- cria nota
- remove nota

### `TimelineEventService`

- lista eventos por cliente
- cria eventos de histórico

### `DashboardService`

- calcula métricas gerais do sistema
- total de clientes
- total de projetos
- projetos em andamento
- projetos finalizados
- valor previsto
- valor recebido
- valor pendente
- receita mensal

## Como o Frontend se Conecta ao Backend

O frontend usa `storageService` como camada única de integração.

Essa camada:

- lê e grava dados em `localStorage`
- tenta consumir a API quando o modo `API` está ativo
- faz fallback automático para o modo local quando a API não está disponível

Principais integrações:

- `GET /api/dashboard`
- `GET /api/clientes`
- `POST /api/clientes`
- `PUT /api/clientes/{id}`
- `POST /api/projetos`
- `PUT /api/projetos/{id}`
- `PATCH /api/projetos/{id}/status`
- `POST /api/pagamentos`
- `POST /api/notas`
- `POST /api/timeline`

## Componentes Principais do Frontend

### `Navigation`

- alterna entre Kanban e Financeiro
- permite escolher `Modo Local` ou `Modo API`
- abre o cadastro de novo cliente

### `DashboardStats`

- exibe KPIs principais
- mostra distribuição por etapa
- exibe próximo prazo e maior projeto

### `KanbanBoard`

- mostra o pipeline em colunas
- permite arrastar clientes entre etapas
- chama atualização de status

### `ClientModal`

- cadastra novos clientes
- coleta dados básicos do lead

### `ClientDrawer`

- edita dados do cliente e projeto
- registra pagamentos
- adiciona notas
- exibe timeline

### `FinanceDashboard`

- mostra resumo financeiro
- lista recebimentos e pendências
- oferece busca por cliente ou empresa

## Padrão de Dados

O frontend trabalha com um modelo de `Client` unificado para facilitar a UI.

Já o backend separa melhor o domínio em:

- `Cliente`
- `Projeto`
- `Pagamento`
- `Nota`
- `TimelineEvent`

O `storageService` faz a ponte entre esses dois modelos.

## Melhorias Já Consolidadas

- suporte a modo local e modo API
- persistência de notas no backend
- persistência de timeline no backend
- atualização parcial de cliente e projeto
- métricas do dashboard consumidas do backend
- padronização do mapeamento de dados entre frontend e backend

## Pontos de Atenção

- O frontend ainda usa um modelo simplificado de cliente para a experiência de uso.
- O backend é mais granular e deve continuar sendo a fonte de verdade para dados persistidos.
- Sempre que possível, regras de negócio devem ficar no backend, não na UI.

## Resumo Final

Este projeto é um CRM leve, modular e com boa base para evolução.

A arquitetura atual já permite:

- testar sem banco
- testar com banco via Docker
- registrar clientes, projetos, pagamentos, notas e histórico
- visualizar métricas operacionais e financeiras

O principal valor do projeto está na combinação de:

- interface rápida e visual
- backend organizado em camadas
- persistência híbrida
- contrato claro entre UI e API

