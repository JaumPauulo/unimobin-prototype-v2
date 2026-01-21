<p align="center">
  <img src="https://unimobin.com.br/brand/logo.png" alt="UniMobin" width="220" />
</p>

<h1 align="center">UniMobin — Protótipo High-Fidelity (SaaS de Aprendizagem Gamificada)</h1>

<p align="center">
  Protótipo de alta fidelidade com experiência premium, mobile-first e navegação estilo SPA.
</p>

---

## ✨ Visão Geral

Este projeto é um **protótipo high-fidelity** do **UniMobin**, um sistema de aprendizagem gamificada com foco em:

- **Navegação SPA** (sem recarregar a página)
- **Mobile-first** (menu hamburger/off-canvas com animação, cards adaptativos, toque otimizado)
- **Tema Claro/Escuro** com persistência (localStorage)
- **Dashboards**, **Catálogo (Cursos/Trilhas)**, **Comunidade moderável**, **Ranking avançado**, **Perfil completo**
- **Dados mockados** (db global) para simular o comportamento real do produto

> **Observação:** Não há backend. Toda a persistência é simulada (mock state/localStorage).

---

## ✅ Funcionalidades Principais

### 🔐 Login
- Tela centralizada com **logo oficial**
- Área de destaque para a logo (faixa branca arredondada)
- Acesso ao app via botão **Entrar**

### 🧭 Navegação SPA + Header
- Navbar fixa **branca (sólida)**, sem transparência
- Menu principal:
  - **Início (Dashboard)**
  - **Catálogo** (dropdown/chooser: **Cursos** ou **Trilhas**)
  - **Comunidade**
  - **Ranking**
  - **Configurações**
- Menu mobile:
  - **Off-canvas** com **slide-in/slide-out**
  - Overlay escurecido
- Dropdown do usuário:
  - Perfil, Segurança, Admin, Sair
- **Notificações corrigidas no mobile** (painel fixed com margens laterais)

### 🏠 Dashboard (Início)
- Hero **colado na navbar** com **vídeo de fundo**
- Sem sobreposição de cards no banner (seções separadas)
- **Curso do Mês** com destaque premium e **CTA funcional**
- Seções com:
  - **Atividades Recentes** (cursos)
  - **Trilhas** (cards ricos)
- Cards com:
  - Progresso
  - Play/Continuar
  - Certificado (quando concluído)
  - Número de pessoas (alunos)

### 🧩 Trilhas (Funcionais)
- Lista de trilhas com cards completos
- Detalhe da trilha:
  - Capa grande, descrição, progresso
  - Lista de cursos com status (pendente/em andamento/concluído)
  - Acesso ao player por curso

### 🎓 Cursos (Catálogo)
- Lista de cursos com:
  - Progresso, status, CTA
  - Certificado quando concluído
  - Pessoas inscritas

### ▶️ Player de Aula (Premium)
- Layout: Vídeo + Playlist (responsivo)
- Controles mock funcionais:
  - Play/Pause, Volume, Speed, Fullscreen (mock)
- Abas:
  - Comentários (com inserção dinâmica em array)
  - Avaliação
- Sem “card de desempenho” (interface direta e limpa)

### 💬 Comunidade (Moderável)
- Feed de posts com ações:
  - Curtir (incrementa, muda visual)
  - Comentar (placeholder/área)
- Modal “Nova Discussão”:
  - Texto + imagem (mock)
  - **Filtro de palavras ofensivas**: `['palavra1','ruim','ofensa']`
  - Bloqueio com alerta vermelho
- Admin:
  - Remover post (pede motivo e remove do estado/DOM)

### 🏆 Ranking Avançado
- Pódio Top 3 com animações suaves
- Lista responsiva (tabela desktop / cards mobile)
- Modos:
  - **Geral (mais ativos)** — score por engajamento (mock)
  - **Por Unidade** — ranking de unidades mais engajadas
  - **Por Setor** — manutenção / adm / motoristas
- **Dark mode totalmente adaptado**

### 👤 Perfil Completo
- Dados completos:
  - Cargo, Unidade, Setor
- Emblemas/badges em grid com destaque visual
- Métricas:
  - Pontos, streak, média de conclusão, aulas assistidas etc.
- “**Meus Cursos**”:
  - Tabs: Concluídos / Em andamento / Pendentes
  - **Curso do Mês** em destaque com alerta se pendente

---

## 🎨 Design System

### Paleta (com mais vida)
- Base: `#10B981`
- Acentos:
  - `#008F8A`
  - `#06C0BA`
  - `#54E25F`
  - `#91FF00`

### Light
- Fundo: `#F3F4F6`
- Cards: `#FFFFFF`

### Dark
- Fundo: `#111827`
- Cards: `#1F2937`

### UI
- Bordas arredondadas (12px+)
- Sombras suaves
- Espaçamento generoso (whitespace)
- Micro-interações (hover/press)
- Animações discretas

---

## 🖼️ Assets Obrigatórios (Links)
- Favicon: `https://unimobin.com.br/favicon.ico`
- Logo: `https://unimobin.com.br/brand/logo.png`
- Vídeo Hero:
  `https://onibus.marcopolo.com.br//storage/banners/video-homemp4-2131352022081462f993e7e1527.mp4`
- Banner Comunidade:
  `https://unimobin.s3.amazonaws.com/public/99423f20-abab-4948-b08c-4c5879364a1d`
- Covers Trilhas:
  - `https://unimobin.s3.amazonaws.com/public/1e787e4c-7d28-4854-b48d-5ffcfefca506`
  - `https://unimobin.s3.amazonaws.com/public/4b960238-8044-4291-af7b-f18b6b08b2f1`

---

## 🧱 Dados Mock (db global)
O projeto utiliza um objeto global `db` contendo:
- `currentUser` (João Paulo — Admin)
- `users` (10–15 usuários com cargo/unidade/setor + métricas)
- `units` (ranking por unidade)
- `trails` (trilhas + cursos dentro)
- `courses` (catálogo geral)
- `posts` (comunidade)
- métricas de engajamento (likes, comments, posts, lessonsWatched, activityScore)

---

## 🚀 Como Rodar

### Opção 1 — Abrir direto no navegador
- Abra o arquivo principal (ex: `index.html`) no navegador.

### Opção 2 — Servidor local (recomendado)
Para evitar problemas de CORS/rotas em alguns navegadores:

```bash
# Se tiver Node.js
npx serve .
# ou
npx http-server .
