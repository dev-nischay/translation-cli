import { translate } from "@vitalets/google-translate-api";

export const translateSentence = async (sentence: string, code: string) => {
  try {
    const { text } = await translate(sentence, { to: code });

    return text;
  } catch (error) {
    error instanceof Error ? error.message : "tool is down right now try again later";
  }
};
