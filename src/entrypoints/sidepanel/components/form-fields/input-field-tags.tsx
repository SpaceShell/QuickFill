import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { X } from "lucide-react";


type InputFieldProps = {
  label: string,
  id: string,
  description: string,
  placeholder?: string,
  defaultValue?: string,
  updateSubmission?: (value: string[]) => void,
}

export function InputFieldTags({label, id, description, placeholder, defaultValue, updateSubmission} : InputFieldProps) {
  const [inputValue, setInputValue] = useState<string>("");
  const [tags, setTags] = useState<string[]>([]);

  const addTag = (value: string) => {
    setTags([...tags, value]);
  }
  const removeTag = (value: string) => {
    const i = tags.indexOf(value);
    setTags(tags.toSpliced(i, 1));
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();

      if (inputValue.trim() != "") {
        addTag(inputValue.trim());
        if (updateSubmission) {
          updateSubmission(tags);
        }
        setInputValue("");
      }
    }
  }

  return (
    <Field className="flex flex-col gap-1">
      <FieldLabel htmlFor={id}>
        {label}
      </FieldLabel>
      <FieldDescription className="label">
        {description}
      </FieldDescription>
      <Input
        id={id}
        placeholder={placeholder}
        className="border-1 border-stone-400"
        defaultValue={defaultValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={(e) => handleKeyDown(e)}
        value={inputValue}
      />
      <div className="flex gap-2 mt-2">
      {
        tags.map((tag, i) => (
          <Badge
          key={i}
          variant="secondary"
          className="w-fit h-fit flex justify-center gap-2 rounded-md py-1 px-2 text-sm font-normal border-1 border-gray-400 ">
            {tag}
            <Button
            type="button"
            onClick={() => removeTag(tag)}
            className="h-fit p-0 flex items-center"
            >
              <X className="h-4 text-stone-600" />
            </Button>
          </Badge>
        ))
      }
      </div>
    </Field>
  );
}
