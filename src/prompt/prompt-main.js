import chalk from "chalk";

export const mainPrompt = [
  {
    name: "select",
    description: chalk.yellow(
      "Escolha a ferramenta, PASSWORD (1) E QR CODE (2)",
    ),
    pattern: /^[1-2]$/,
    message: chalk.white.bgRed.bold(
      "Não foi possivel selecionar, escolha entre 1 e 2!",
    ),
    required: true,
  },
];
