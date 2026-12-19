import { useState } from "react";
import { Separator } from "@/components/ui/separator";
import { SidebarHeader } from "./components/sidebar-header";
import { ProfileSelector, type Profile } from "./components/profile-selector";
import { SavedFields } from "./components/saved-fields";
import { ProfileProvider } from "@/contexts/profile-context";


export default function App() {
  return (
    <ProfileProvider>
        <aside className="flex min-h-screen w-full flex-col gap-3">
            <SidebarHeader onOpenSettings={() => console.log("Open settings")} />
            <div className="px-4 py-3 flex flex-col gap-7">
                {/* <Separator className="h-0.5 bg-stone-200"/> */}
                <SavedFields count={0} />
            </div>
        </aside>
    </ProfileProvider>
  );
}