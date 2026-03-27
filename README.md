# MedBridge Academy — Tracker

Dashboard interativo para acompanhar sua trilha de **Hardware Hacking & Engenharia Reversa para Engenharia Clínica**.

## 🚀 Deploy na Vercel (3 minutos)

### Opção 1: Via GitHub (recomendado)

1. Crie um repositório no GitHub
2. Faça push deste projeto:

```bash
git init
git add .
git commit -m "MedBridge Academy Tracker"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/medbridge-tracker.git
git push -u origin main
```

3. Acesse [vercel.com](https://vercel.com) e faça login com GitHub
4. Clique em **"New Project"** → selecione o repositório
5. A Vercel detecta automaticamente que é Vite + React
6. Clique em **"Deploy"** — pronto!

Seu app estará em: `https://medbridge-tracker.vercel.app`

### Opção 2: Via CLI

```bash
npm install -g vercel
vercel login
vercel
```

## 💻 Desenvolvimento local

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173`

## 📦 Build

```bash
npm run build
```

Output em `dist/` — pode hospedar em qualquer servidor estático.

## 🔧 Tecnologias

- **React 18** + **Vite 5**
- **localStorage** para persistência (dados ficam no navegador)
- Zero dependências externas além de React

## 📱 Funcionalidades

- ✅ Checklist de tarefas por módulo (7 módulos, 12 meses)
- ✅ Projetos práticos com steps
- ✅ Registro de notas por módulo
- ✅ Log de horas de estudo com estatísticas
- ✅ Lista de ferramentas com preços
- ✅ Progresso visual (barras, percentuais)
- ✅ Dados persistentes (localStorage)
- ✅ Design dark theme responsivo

## 📄 Licença

Uso pessoal. Criado para engenheiros clínicos que querem dominar hardware hacking.
