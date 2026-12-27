import { useNavigate, useSearchParams } from "react-router";
import { IconButton } from "./components/buttons/icon-button";
import { InputField } from "./components/input-field";
import { FieldDescription, FieldGroup, FieldLegend, FieldSet } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { AddFieldButton } from "./components/buttons/add-field-button";

export default function EditFieldScreen() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const fieldLabel = searchParams.get("label");
  const fieldValue = searchParams.get("value");

  return (
    <aside className="flex min-h-screen w-full flex-col gap-3">
      <header className="flex items-center gap-2">
        <IconButton onClick={() => navigate('/')} type="Back" size="big"/>
        <h1 className="text-lg font-semibold">Field Settings</h1>
      </header>
      <div className="flex flex-col gap-3 gap-4 px-4 py-3">
      <FieldSet>
        <FieldLegend className="sr-only">Field Settings</FieldLegend>
        <FieldGroup>
          <InputField label="Saved Field Name" id="saved-field-name" description="The name of the field" defaultValue={fieldLabel ? fieldLabel : ""}/>
          <InputField label="Key Terms" id="key-terms" description="Additional words to help identify the field. (Optional)"/>
          <InputField label="Similar Questions" id="similar-qs" description="Other ways the field may be worded. (Optional)"/>
          <InputField label="Similar Responses" id="similar-rsps" description="Other ways the response may be worded. (Radio or checkbox fields only, optional)"/>
        </FieldGroup>
      </FieldSet>
      <AddFieldButton fieldValue={fieldValue ? fieldValue : ""}/>
      </div>
    </aside>
  );
}
