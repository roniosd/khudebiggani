import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandList,
} from "@/components/ui/command";

export const AccorContent = ({ item, title, children, isSearch = true }) => {
  return (
    <AccordionItem value={item}>
      <AccordionTrigger className="hover:no-underline uppercase p-1 mb-2 text-[#11142D] cursor-pointer text-base">
        {title}
      </AccordionTrigger>
      <AccordionContent className={"  text-[#11142D] text-lg"}>
        {isSearch ? (
          <Command>
            <CommandList>
              <div className="sticky top-0 z-10 bg-white border-b">
                <CommandInput placeholder="Searching..." />
              </div>
              <CommandEmpty>No data found.</CommandEmpty>
              <CommandGroup>{children}</CommandGroup>
            </CommandList>
          </Command>
        ) : (
          children
        )}
      </AccordionContent>
    </AccordionItem>
  );
};
