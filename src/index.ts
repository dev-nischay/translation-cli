#!/usr/bin/env node
import yargs from "yargs";
import { hideBin } from "yargs/helpers";
import { parseSentence, showHelp, showAll, parseLanguage } from "./utils/parseSentence.js";
import { translateSentence } from "./utils/translate.js";
import { prettifyOutput } from "./utils/prettyify.js";
const usage = "\nUsage: tran <lang_name> sentence to be translated";

async function main() {
  const argv = yargs()
    .usage(usage)
    .option("l", {
      alias: "languages",
      describe: "List all supported languages.",
      type: "boolean",
      demandOption: false,
    })
    .help()
    .parseSync(hideBin(process.argv));

  if (!argv.l) {
    showHelp(usage);
    return;
  }
  if (argv._[0]) {
    const lang = argv._[0];
    const sentence = parseSentence(argv._ as string[]);

    if (sentence.length == 0) {
      console.error("\nThe entered sentence is like John Cena, I can't see it!\n");
      console.log("Enter tran --help to get started.\n");
      return;
    }

    const code = parseLanguage(lang as string);
    const translatedText = await translateSentence(sentence, code);
    prettifyOutput(translatedText as string);
    return;
  } else if (argv.l) {
    showAll();
    return;
  }
}
main();
