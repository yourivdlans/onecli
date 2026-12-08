import { useState } from "react";
import { pastedOpRef } from "@onecli/api/validations/secret";
import { presentKeyValue } from "@/lib/key-value-presentation";

/** References are readable by default; changing source resets the eye toggle. */
export const useKeyVisibility = (value: string) => {
  const source = presentKeyValue(pastedOpRef(value));
  const reference = source.reference !== null;
  const [visibility, setVisibility] = useState({ reference, shown: reference });
  if (visibility.reference !== reference) {
    setVisibility({ reference, shown: reference });
  }
  return {
    source,
    shown: visibility.shown,
    toggle: () =>
      setVisibility((current) => ({ reference, shown: !current.shown })),
  };
};
