import { useState } from "react";
import { ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ProfileProvider, useProfile } from "@/components/contexts/profile-context";

export interface Profile {
  value: string;
  label: string;
}

type ProfileSelectorProps = {
  profiles: Profile[];
  onProfileSelected: (value: string) => void;
}

export interface Profile {
  label: string;
  value: string;
}

export function ProfileSelector() {
  const [profileSelected, setProfileSelected] = useState("default");
  const {profiles, setProfiles, selectProfile} = useProfile();

  const checkSelectedProfile = (profileValue: string) => {
    if (profileValue == "") {
      console.log("Create new")
    } else {
      selectProfile(profileValue);
      setProfileSelected(profileValue)
    }
  }

  return (
    <div>
      {/* <Label htmlFor="profile-selector" className="px-2 font-normal text-xs text-stone-600">Profile</Label> */}
      <DropdownMenu>
        <DropdownMenuTrigger id="profile-selector" render={
          <Button variant="ghost" className="w-full px-2 flex justify-between hover:bg-stone-50 font-normal">
            Default
            <ChevronsUpDown/>
          </Button>
          } />
        <DropdownMenuContent className="w-full bg-white ring-1 ring-stone-500/10" align="start">
          <DropdownMenuGroup>
            <DropdownMenuLabel>Select Profile</DropdownMenuLabel>
            <DropdownMenuRadioGroup value={profileSelected} onValueChange={(value) => checkSelectedProfile(value)}>
              {
                profiles.map((profile) => (
                  <DropdownMenuRadioItem 
                    value={profile.value}
                  >
                    {profile.label}
                  </DropdownMenuRadioItem>
                ))
              }
              <DropdownMenuRadioItem 
                value={""}
              >
                Create new profile +
              </DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}