import { Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import MarbleFullLogo from "@/assets/MarbleFullLogo.svg"
import { ProfileSelector } from "./profile-selector";

interface SidebarHeaderProps {
  onOpenSettings?: () => void;
}

export function SidebarHeader({ onOpenSettings }: SidebarHeaderProps) {
  return (
    <header className="flex h-16 items-center justify-between px-4 border-b-1 border-stone-200">
      <img src={MarbleFullLogo} alt="Marble Logo" className="w-20" />
      <div className="flex flex-row gap-5 items-center">
        <ProfileSelector/>
        <Button
          variant="ghost"
          size={"lg"}
          onClick={onOpenSettings}
          aria-label="Settings"
          className=""
        >
          <Settings className="size-5"/>
        </Button>
      </div>
    </header>
  );
}