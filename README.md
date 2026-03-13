# 🎓 Sistema Escolar Seguro (Portal Escolar)

Bem-vindo ao **Portal Escolar**, uma aplicação web desenvolvida para simular a gestão acadêmica e a interação em sala de aula. O projeto conecta Diretores, Professores e Alunos em uma interface única e intuitiva.

## 🚀 Funcionalidades

O sistema possui painéis distintos baseados no login do usuário:

### 1. 👔 Painel do Diretor
- **Cadastro de Usuários:** Registra novos alunos e professores, definindo disciplinas e senhas.
- **Gestão Financeira:** Controle simples de registro de pagamentos de funcionários.

### 2. 👨‍🏫 Painel do Professor
- **Feed de Dúvidas:** Visualiza perguntas enviadas pelos alunos da sua matéria.
- **Postagem de Materiais:** Envia conteúdos, avisos e simula anexos PDF para a turma.

### 3. 👨‍🎓 Painel do Aluno
- **Tira-Dúvidas:** Envia perguntas direcionadas a matérias específicas.
- **Materiais de Estudo:** Acesso ao feed de conteúdos postados pelos professores.

## 🛠️ Tecnologias
- **HTML5 & CSS3:** Interface moderna e responsiva com animações.
- **JavaScript (Vanilla):** Lógica de "banco de dados" em memória (sem backend real), autenticação e manipulação do DOM.

---

## 🏃 Como Rodar o Projeto

### Acesso Local
1. Baixe os arquivos do repositório.
2. Abra o arquivo `index.html` diretamente em seu navegador.

### 🔐 Credenciais de Teste
O sistema já vem com usuários pré-configurados no código (`script.js`):

| Perfil | Login (ID) | Senha |
|--------|------------|-------|
| **Diretor** | `admin` | `123` |
| **Aluno** | `aluno1` | `123` |

> **Nota:** Como o sistema usa armazenamento em memória volátil, ao atualizar a página (F5), todos os novos cadastros feitos manualmente serão perdidos e o sistema volta ao estado inicial.

---

## 🌐 Acesso Remoto (Cloudflare Tunnel)

Este projeto inclui o script `start-tunnel.ps1` para expor seu servidor local para a internet de forma segura.

1. Inicie um servidor HTTP local na pasta do projeto (ex: `python -m http.server 8080`).
2. Execute o script no PowerShell para gerar um link público temporário:
   ```powershell
   .\start-tunnel.ps1 -Quick -Port 8080
   ```
3. Copie a URL gerada (ex: `https://exemplo.trycloudflare.com`) e acesse de qualquer dispositivo.
