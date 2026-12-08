import { cn } from "@onecli/ui/lib/utils";
import type { ItemDetails } from "@/lib/api/v2-items";
import { dayOf } from "@/lib/screens/items/item-words";

interface ValueSource {
  reference: string | null;
  description: string;
}

const inlineSource: ValueSource = {
  reference: null,
  description: "Never sent to agents",
};

const valueSourceOf = (item: Pick<ItemDetails, "opRef">): ValueSource =>
  item.opRef
    ? {
        reference: item.opRef,
        description: "Resolves using 1Password and never sent to agents",
      }
    : inlineSource;

export const ItemValue = ({
  item,
}: {
  item: Pick<ItemDetails, "opRef" | "rotatedAt">;
}) => {
  const source = valueSourceOf(item);
  const external = source.reference !== null;

  return (
    <div
      className={cn(
        "min-w-0",
        external
          ? "flex flex-col gap-1"
          : "flex flex-wrap items-center gap-x-3 gap-y-1",
      )}
    >
      {external ? (
        <span className="font-mono text-[13px] break-all">
          {source.reference}
        </span>
      ) : (
        <span aria-hidden="true" className="font-mono tracking-widest">
          ••••••••••••••••••••
        </span>
      )}
      <span className={external ? "text-muted-foreground text-xs" : undefined}>
        {source.description}
      </span>
      <span className={cn("text-muted-foreground", external && "text-xs")}>
        Set <time dateTime={item.rotatedAt}>{dayOf(item.rotatedAt)}</time>
      </span>
    </div>
  );
};
