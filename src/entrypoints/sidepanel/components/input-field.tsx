import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";


type InputFieldProps = {
  label: string,
  id: string,
  description: string,
  placeholder?: string,
  defaultValue?: string,
}

export function InputField({label, id, description, placeholder, defaultValue} : InputFieldProps) {
  return (
    <Field className="flex flex-col gap-1.5">
      <FieldLabel htmlFor={id}>
        {label}
      </FieldLabel>
      <FieldDescription className="label">
        {description}
      </FieldDescription>
      <Input
        id={id}
        placeholder={placeholder}
        required
        className="border-1 border-stone-400"
        defaultValue={defaultValue}
      />
    </Field>
  );
}
