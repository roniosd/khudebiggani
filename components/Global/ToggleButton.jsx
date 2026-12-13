import { ToggleLeft, ToggleRight } from "lucide-react";
import { FormLabel } from "../ui/form";

export const ToggleButton = ({ disabled, setStatus, status, label }) => {
  return (
    <div className="flex items-center gap-2">
      {label && (
        <FormLabel className={"text-lg text-accent-foreground capitalize"}>
          {label}
        </FormLabel>
      )}
      <button
        className="cursor-pointer disabled:cursor-not-allowed"
        onClick={() => setStatus(!status)}
        type="button"
        disabled={disabled}
      >
        {status ? (
          <ToggleRight className="text-green-500" size={35} />
        ) : (
          <ToggleLeft className="text-red-500" size={35} />
        )}
      </button>
    </div>
  );
};
