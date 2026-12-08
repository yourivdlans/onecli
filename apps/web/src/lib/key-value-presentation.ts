export interface KeyValuePresentation {
  reference: string | null;
  description: string;
  inputHint: string | null;
}

const inlineValue: KeyValuePresentation = {
  reference: null,
  description: "Never sent to agents",
  inputHint: null,
};

export const presentKeyValue = (opRef: string | null): KeyValuePresentation => {
  if (!opRef) return inlineValue;
  const description = "Resolves using 1Password and never sent to agents";
  return { reference: opRef, description, inputHint: `${description}.` };
};
