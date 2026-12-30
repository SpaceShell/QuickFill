import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { IconButton } from "./components/buttons/icon-button";
import { InputField } from "./components/form-fields/input-field";
import { InputFieldTags } from "./components/form-fields/input-field-tags";
import { FieldGroup, FieldLegend, FieldSet } from "@/components/ui/field";
import { AddFieldButton } from "./components/buttons/add-field-button";
import { type savedField } from "@/components/contexts/profile-context";

export default function EditFieldScreen() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [savedField, setSavedField] = useState<savedField>({
    label: searchParams.get("label") ?? "",
    fieldValue: searchParams.get("value") ?? "",
    type: searchParams.get("type") ?? "",
    keyTerms: [],
    similarQuestions: [],
    similarResponses: [],
    id: searchParams.get("id") ?? "",
  });

  const updateLabel = (value: string) => {
    setSavedField({
      ...savedField,
      label: value
    });
  }
  const updateKeyTerms = (value: string[]) => {
    setSavedField({
      ...savedField,
      keyTerms: value
    });
  }
  const updateSimilarQuestions = (value: string[]) => {
    setSavedField({
      ...savedField,
      similarQuestions: value
    });
  }
  const updateSimilarResponses = (value: string[]) => {
    setSavedField({
      ...savedField,
      similarResponses: value
    });
  }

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
          <InputField
          label="Saved Field Name"
          id="saved-field-name"
          description="The name of the field"
          defaultValue={savedField.label}
          updateSubmission={updateLabel}
          />
          <InputFieldTags 
          label="Key Terms"
          id="key-terms"
          description="Additional words to help identify the field. (Optional)"
          updateSubmission={updateKeyTerms}
          />
          <InputFieldTags
          label="Similar Questions"
          id="similar-qs"
          description="Other ways the field may be worded. (Optional)"
          updateSubmission={updateSimilarQuestions}
          />
          <InputFieldTags
          label="Similar Responses"
          id="similar-rsps"
          description="Other ways the response may be worded. (Radio or checkbox fields only, optional)"
          updateSubmission={updateSimilarResponses}
          />
        </FieldGroup>
      </FieldSet>
      <AddFieldButton savedField={savedField}/>
      </div>
    </aside>
  );
}
