// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { KeyValueField, CompactKeyValueField } from "./key-value-field";
import { LlmKeyRow } from "./llm-key-row";

afterEach(cleanup);

for (const Field of [KeyValueField, CompactKeyValueField]) {
  describe(Field.name, () => {
    it.each(["op://vault/item/field", '"op://vault/item/field"'])(
      "shows a pasted reference by default and lets the eye hide it",
      async (value) => {
        render(<Field value={value} onValueChange={vi.fn()} />);
        expect(screen.getByDisplayValue(value)).toHaveAttribute("type", "text");
        await userEvent.click(
          screen.getByRole("button", { name: "Show the key" }),
        );
        expect(screen.getByDisplayValue(value)).toHaveAttribute(
          "type",
          "password",
        );
      },
    );

    it("hides ordinary values again when replacing a reference", () => {
      const { rerender } = render(
        <Field value="plain-secret" onValueChange={vi.fn()} />,
      );
      expect(screen.getByDisplayValue("plain-secret")).toHaveAttribute(
        "type",
        "password",
      );
      rerender(<Field value="op://vault/item/field" onValueChange={vi.fn()} />);
      expect(screen.getByDisplayValue("op://vault/item/field")).toHaveAttribute(
        "type",
        "text",
      );
      rerender(<Field value="another-secret" onValueChange={vi.fn()} />);
      expect(screen.getByDisplayValue("another-secret")).toHaveAttribute(
        "type",
        "password",
      );
    });
  });
}

it("uses the 1Password hint only for references", () => {
  const { rerender } = render(
    <KeyValueField value="plain-secret" onValueChange={vi.fn()} />,
  );
  expect(
    screen.getByText("Encrypted. Never shown again, never sent to agents."),
  ).toBeInTheDocument();
  rerender(
    <KeyValueField value='"op://vault/item/field"' onValueChange={vi.fn()} />,
  );
  expect(
    screen.getByText("Resolves using 1Password and never sent to agents."),
  ).toBeInTheDocument();
  expect(screen.queryByText(/Encrypted\./)).not.toBeInTheDocument();
});

it("shows references and the 1Password hint in an LLM key row", async () => {
  const user = userEvent.setup();
  render(
    <LlmKeyRow
      label="OpenAI API key"
      keyUrl="https://example.com"
      pending={false}
      sending={false}
      onOpenChange={vi.fn()}
      onSubmit={vi.fn()}
    />,
  );
  await user.click(screen.getByRole("button", { name: /Add key/ }));
  const input = screen.getByLabelText("OpenAI API key");
  expect(input).toHaveAttribute("type", "password");
  await user.type(input, '"op://vault/item/field"');
  expect(input).toHaveAttribute("type", "text");
  expect(
    screen.getByText("Resolves using 1Password and never sent to agents."),
  ).toBeInTheDocument();
  await user.clear(input);
  await user.type(input, "plain-secret");
  expect(input).toHaveAttribute("type", "password");
  expect(
    screen.queryByText("Resolves using 1Password and never sent to agents."),
  ).not.toBeInTheDocument();
});
