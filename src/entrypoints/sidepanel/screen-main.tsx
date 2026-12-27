import { useState, useEffect } from "react";
import { Separator } from "@/components/ui/separator";
import { SidebarHeader } from "./components/sidebar-header";
import { SavedFields } from "./components/saved-fields";
import { ProfileProvider } from "@/components/contexts/profile-context";
import { NewFieldsFound } from "./components/new-fields-found";
import { type Field } from "@/components/types/form";

async function getCurrentTabHTML(): Promise<string | undefined> {
  // Get the currently active tab and grab the full HTML
  const [activeTab] = await browser.tabs.query({ active: true, currentWindow: true });
  if (!activeTab?.id) return;

  const results = await browser.scripting.executeScript({
    target: { tabId: activeTab.id },
    func: () => document.documentElement.outerHTML,
  });

  return results[0]?.result;
}

export default function MainScreen() {
  const [newFields, setNewFields] = useState<Field[]>([]);

  useEffect(() => {
    const getFormFields = async () => {
      const html = await getCurrentTabHTML();
      if (html) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, "text/html");

        const inputs = doc.querySelectorAll("input");
        // const selects = doc.querySelectorAll('select');
        const labels = doc.querySelectorAll("label");

        const label_info: { [key: string]: string } = {};
        for (let label of labels) {
          if (label.htmlFor) {
            label_info[label.htmlFor] = label.textContent;
          }
        }

        const allFields = [];

        for (let input of inputs) {
          if (input.id in label_info) {
            let fieldInfo = {
              id: input.id,
              element: "input",
              type: input.type,
              label: label_info[input.id] ?? "",
              current_value: input.value,
            };
            allFields.push(fieldInfo);
          }
        }

        setNewFields(allFields);
        return;
      }
      setNewFields([]);
    };

    getFormFields();
    browser.tabs.onActivated.addListener(getFormFields);
    return () => {
      browser.tabs.onActivated.removeListener(getFormFields);
    };
  }, []);

  return (
    <ProfileProvider>
      <aside className="flex min-h-screen w-full flex-col gap-3">
        <SidebarHeader onOpenSettings={() => console.log("Open settings")} />
        <div className="px-4 py-3 flex flex-col gap-7">
          <SavedFields count={0} />
          <Separator className="h-0.25 bg-stone-200" />
          <NewFieldsFound newFields={newFields} />
        </div>
      </aside>
    </ProfileProvider>
  );
}
