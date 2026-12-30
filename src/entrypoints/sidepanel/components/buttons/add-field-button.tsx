import { Button } from "@/components/ui/button";
import { useProfile, type savedField } from "@/components/contexts/profile-context";

type AddFieldButtonProps = {
  savedField: savedField,
}

export function AddFieldButton({savedField} : AddFieldButtonProps) {
  const {saveFieldToProfile} = useProfile();
  
  return (
   <Button
      variant={"default"}
      className={`px-5 ${savedField.fieldValue == "" ? "bg-stone-100 text-stone-600" : "bg-dark-blue text-white"}`}
      onClick={() => saveFieldToProfile(savedField)}
    >
      {" "}
      Add +{" "}
    </Button>
  );
}
