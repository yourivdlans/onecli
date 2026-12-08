import { useState } from "react";
import { pastedOpRef } from "@onecli/api/validations/secret";

/** References are readable by default; changing source resets the eye toggle. */
export const useKeyVisibility = (value: string) => {
  const reference = pastedOpRef(value) !== null;
  const [visibility, setVisibility] = useState({ reference, shown: reference });
  if (visibility.reference !== reference) {
    setVisibility({ reference, shown: reference });
  }
  return {
    reference,
    shown: visibility.shown,
    toggle: () =>
      setVisibility((current) => ({ reference, shown: !current.shown })),
  };
};
