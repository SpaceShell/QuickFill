import { Badge } from "@/components/ui/badge";
import { type Field } from "@/components/types/form";
import { NewField } from "./new-field";


type NewFieldsFoundProps = {
  newFields: Array<Field>,
}

export function NewFieldsFound({ newFields }: NewFieldsFoundProps) {
  return (
    <section className="flex flex-1 flex-col">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-base font-semibold text-foreground">New Fields Found</h2>
        <Badge
          variant="secondary"
          className="h-fit w-fit justify-center rounded-full px-2 text-sm bg-stone-100"
        >
          {Object.keys(newFields).length}
        </Badge>
      </div>
      <div className="flex flex-col gap-2">
				{
					newFields.map((field, i) => (
						<NewField key={i} field={field}/>
					))
				}
      </div>
    </section>
  );
}