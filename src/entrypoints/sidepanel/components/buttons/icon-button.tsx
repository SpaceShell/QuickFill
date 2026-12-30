import { ArrowLeft, ChevronRight, EllipsisVertical, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

type IconButtonProps = {
  onClick: () => void | Promise<void>,
  type: "Locate" | "Expand" | "Back" | "Options";
  size?: "default" | "big"
}

export function IconButton({onClick, type, size} : IconButtonProps) {
  return (
    <Button
      variant={"default"}
      className="h-fit p-1.5 hover:bg-dark-blue hover:text-white"
      onClick={onClick}
    >
      {type == "Expand" && <ChevronRight className={size == "big" ? "size-5" : "size-4"} />}
      {type == "Locate" && <Search className={size == "big" ? "size-5" : "size-4"} />}
      {type == "Back" && <ArrowLeft className={size == "big" ? "size-5" : "size-4"} />}
      {type == "Options" && <EllipsisVertical className={size == "big" ? "size-5" : "size-4"} />}
    </Button>
  );
}
