import { useProfile, type savedField } from "@/components/contexts/profile-context";
import { Badge } from "@/components/ui/badge";
import { ClipboardPen } from "lucide-react";
import { SavedField } from "./fields-detected/saved-field";

export function SavedFields() {
  const {activeProfile} = useProfile();

  return (
    <section className="flex flex-1 flex-col">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-foreground">Saved Fields</h2>
        <Badge
          variant="secondary"
          className="h-fit w-fit justify-center rounded-full px-2 text-sm bg-stone-100"
        >
          {activeProfile.savedFields.length}
        </Badge>
      </div>

      {
      !activeProfile.savedFields 
      ? 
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
      :
        activeProfile.savedFields.map((savedField: savedField, i: number) => (
          <SavedField key={i} field={savedField}/>
        ))
      }
    </section>
  );
}