import chalk from "chalk";
import boxen from "boxen";
export const prettifyOutput = (text: string) => {
  console.log(
    "\n" + boxen(chalk.green("\n" + text + "\n"), { padding: 1, borderColor: "green", dimBorder: true }) + "\n",
  );
};
