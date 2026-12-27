import { type Field } from "@/components/types/form";
import { ChevronRight, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router";
import { IconButton } from "./buttons/icon-button";
import { AddFieldButton } from "./buttons/add-field-button";

const fieldTypeDisplays: { [key: string]: string } = {
  text: "Text Field",
  file: "File Attachment",
  tel: "Phone Field",
};

const locateField = async (id: string) => {
  const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id) return;

  try {
    await browser.tabs.sendMessage(tab.id, {
      type: "SCROLL_TO_FIELD",
      id: id,
    });
  } catch (err) {
    console.warn("Content script not ready on this tab:", err);
  }
};

type FieldChangeMessage = {
  type: string,
  field: {
    id: string,
    value: string,
    url: string,
  }
}

export function NewField({ field }: { field: Field }) {
  const [fieldValue, setFieldValue] = useState(field.current_value == "" ? "No response yet." : field.current_value);
  const navigate = useNavigate();

  useEffect(() => {
    browser.runtime.onMessage.addListener(async (message: FieldChangeMessage, sender) => {
      // Get the currently active tab and receive the updated field
      if (message?.type !== 'FIELD_CHANGED') return;

      const [activeTab] = await browser.tabs.query({ active: true, currentWindow: true });
      if (sender.tab?.id !== activeTab?.id) return;

      if (message.field.id == field.id) {
        if (message.field.value == "") {
          setFieldValue("No response yet.");
        } else {
          setFieldValue(message.field.value);
        }
      }
    });
  }, [])

  return (
    <div
      className="w-full px-4 py-2 hover:bg-stone-100/40"
    >
      <div className="items-center gap-2">
        <div className="w-full flex flex-col justify-between">
          <p className="secondary-text">
            {fieldTypeDisplays[field.type]} - {field.type}
          </p>
          <div className="flex gap-2 justify-between w-full">
            <div className="flex gap-2 items-center">
              <IconButton onClick={() => locateField(field.id)} type="Locate"/>
              <p className="text-base font-normal">{field.label}</p>
            </div>
            <div className="flex gap-2 items-center">
              <AddFieldButton fieldValue={fieldValue}/>
              <IconButton onClick={() => navigate(`/edit-field?label=${field.label}&value=${fieldValue}`)} type="Expand"/>
            </div>
          </div>
          <p className="pl-9.5 w-full text-base font-normal label">{fieldValue}</p>
        </div>
      </div>
    </div>
  );
}
