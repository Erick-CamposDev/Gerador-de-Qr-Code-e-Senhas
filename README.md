# 🚀 Gerador de QR CODE e Senhas.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow)
![Node.js](https://img.shields.io/badge/Node.js-20+-green)
![License](https://img.shields.io/badge/license-MIT-orange)
![Status](https://img.shields.io/badge/status-concluído-brightgreen)

---

## 📌 Sobre o Projeto

O **Gerador de QR Code e Senhas** é uma aplicação de linha de comando (CLI) desenvolvida em **Node.js**, que permite gerar:

- 🔐 **Senhas seguras e personalizáveis**
- 📱 **QR Codes diretamente no terminal**

Ideal para desenvolvedores, e-commerces ou qualquer pessoa que precise de soluções rápidas para **segurança** e **identificação digital**.

---

## ✨ Funcionalidades

- 🔐 Geração de senhas com:
  - Letras maiúsculas
  - Letras minúsculas
  - Números
  - Símbolos

- 📱 Geração de QR Codes a partir de links
- 🎨 Interface interativa no terminal com cores (via `chalk`)
- ⚙️ Configuração via arquivo `.env`
- 🧠 Código organizado em camadas (services, utils, prompts)
- ⚠️ Tratamento básico de erros

---

## ⚙️ Instalação e Configuração

### 📋 Pré-requisitos

- Node.js instalado (>= 20)
- npm

### 📦 Instalação

```bash
npm install
```

### 🛠️ Configuração (.env)

Crie um arquivo `.env` na raiz do projeto:

```env
UPPERCASE_LETTERS=true
LOWERCASE_LETTERS=true
NUMBERS=true
SYMBOLS=true
PASSWORD_LENGTH=8
```

---

## ▶️ Uso

### 🚀 Rodar o projeto

```bash
npm run start
```

### 💻 Menu interativo

```bash
[1] Gerar senha
[2] Gerar QR Code
```

### 🔐 Exemplo de saída (senha)

```bash
🔐 SENHA GERADA:
A8f$K2!z
```

### 📱 Exemplo de QR Code

<p align="center">
    <img alt="Imagem de demonstraçaõ do qr code" src="src/assets/qrcode-photo.jpg" width="600">
</p>

---

## 🧱 Estrutura do Projeto

```bash
src/
├── index.js
├── prompt/
│   ├── prompt-main.js
│   └── prompt-qr.js
├── services/
│   ├── qr-generate.js
│   └── password/
│       ├── password-confirmation.js
│       ├── password-generate.js
│       └── passwordUtils/
│           └── password-chars.js
└── utils/
    └── handles.js
```

### 📌 Explicação

| Pasta/Arquivo | Descrição                            |
| ------------- | ------------------------------------ |
| `index.js`    | Ponto de entrada da aplicação        |
| `prompt/`     | Interação com o usuário via terminal |
| `services/`   | Regras de negócio                    |
| `utils/`      | Funções reutilizáveis                |

---

## 🧰 Tecnologias Utilizadas

- ⚙️ [Node.js](https://nodejs.org/)
- 🎨 [chalk](https://www.npmjs.com/package/chalk)
- 💬 [prompt](https://www.npmjs.com/package/prompt)
- 📱 [qrcode-terminal](https://www.npmjs.com/package/qrcode-terminal)

---

## 🤝 Contribuição

Contribuições são sempre bem-vindas! 🚀

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/minha-feature`)
3. Commit suas mudanças (`git commit -m 'feat: minha nova feature'`)
4. Push (`git push origin feature/minha-feature`)
5. Abra um Pull Request

---

## 📄 Licença

Este projeto está sob a licença MIT.

🔗 [https://opensource.org/licenses/MIT](https://opensource.org/licenses/MIT)

---

## 👨‍💻 Autor

Desenvolvido por **Erick Campos** 🚀

---

## ⭐ Apoie o projeto

Se este projeto te ajudou, considere dar uma ⭐ no repositório!
