import chalk from "chalk";

export const linkPrompt = [
  {
    name: "link",
    description: chalk.yellow("Coloque o link do site para gerar o qr code: "),
    pattern: /^https?:\/\/.+/,
    message: chalk.bgRed("Digite um link valido! (https/http)"),
    required: true,
  },
];

export const qrPrompt = [
  {
    name: "select",
    description: chalk.yellow(
      "Selecione o tipo de qr code para ser gerado: (1 - NORMAL / 2 - TERMINAL)",
    ),
    pattern: /^[1-2]$/,
    message: chalk.bgRed("Não foi possivel selecionar, escolha entre 1 e 2!"),
    required: true,
  },
];
