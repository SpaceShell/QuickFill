import { type Field } from "@/components/types/form";
import { useNavigate } from "react-router";
import { IconButton } from "../buttons/icon-button";
import { AddFieldButton } from "../buttons/add-field-button";
import { type savedField } from "@/components/contexts/profile-context";
import { Pencil } from "lucide-react";
import { FillFieldButton } from "../buttons/fill-field-button";


export function SavedField({ field }: { field: savedField } ) {
  return (
    <div
      className="w-full px-4 py-2 hover:bg-stone-100/40"
    >
      <div className="items-center gap-2">
        <div className="w-full flex flex-col justify-between">
          <p className="secondary-text">
            {field.type}
          </p>
          <div className="flex gap-2 justify-between w-full">
            <div className="flex gap-2 items-center">
              <div className="p-1.5 rounded-md">
              <Pencil className="size-4"/>
              </div>
              <p className="text-base font-normal">{field.label}</p>
            </div>
            <div className="flex gap-2 items-center">
              <FillFieldButton/>
              <IconButton 
              onClick={() => {}} // TASK: Make it so that it opens a submenu with options "Delete" and "Edit", where edit will be a separate screen
              type="Options"
              />
            </div>
          </div>
          <p className="pl-9.5 w-full text-base font-normal label">{field.fieldValue}</p>
        </div>
      </div>
    </div>
  );
}
