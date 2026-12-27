import { Button } from "@/components/ui/button";

type AddFieldButtonProps = {
  fieldValue: string,
}

export function AddFieldButton({fieldValue} : AddFieldButtonProps) {
  return (
   <Button
      variant={"default"}
      className={`px-5 ${fieldValue == "No response yet." ? "bg-stone-100 text-stone-600" : "bg-dark-blue text-white"}`}
    >
      {" "}
      Add +{" "}
    </Button>
  );
}
