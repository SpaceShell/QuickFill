import { Badge } from "@/components/ui/badge";
import { ClipboardPen } from "lucide-react";

interface SavedFieldsProps {
  count?: number;
}

export function SavedFields({ count = 0 }: SavedFieldsProps) {
  return (
    <section className="flex flex-1 flex-col">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-foreground">Saved Fields</h2>
        <Badge
          variant="secondary"
          className="h-fit w-fit justify-center rounded-full px-2 text-sm bg-stone-100"
        >
          {count}
        </Badge>
      </div>

      {count === 0 && (
        <div className="mt-10 flex flex-col gap-2 items-center text-center">
          <ClipboardPen/>
          <p className="text-sm font-semibold text-foreground">
            No questions found.
          </p>
          <p className="mt-2 max-w-7/8 secondary-text">
            As you fill out forms, we'll detect questions and let you save
            your responses for next time.
          </p>
        </div>
      )}
    </section>
  );
}