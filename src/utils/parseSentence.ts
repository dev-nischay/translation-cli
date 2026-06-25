import { languages } from "../languages.js";
import chalk from "chalk";

export function parseSentence(words: string[]) {
  const parsed = words.slice(1).join(" ");
  return parsed;
}

export function showHelp(usage: string) {
  console.log(usage);
  console.log("\nOptions:\r");
  console.log("\t--version\t      " + "Show version number." + "\t\t" + "[boolean]\r");
  console.log("    -l, --languages\t" + "      " + "List all languages." + "\t\t" + "[boolean]\r");
  console.log("\t--help\t\t      " + "Show help." + "\t\t\t" + "[boolean]\n");
}

export function showAll() {
  console.log(chalk.magenta.bold("\nLanguage Name\t\tISO-639-1 Code\n"));
  for (let [key, value] of languages) {
    console.log(`\n ${key} \t\t\t ${value}\n`);
  }
}

export function parseLanguage(language: string) {
  if (language.length == 2) {
    return language;
  }
  if (languages.has(language)) {
    return languages.get(language);
  } else {
    console.error("Language not supported!");
    return;
  }
}
