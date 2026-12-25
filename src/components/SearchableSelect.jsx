import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/Popover";
import { Command } from "cmdk";
import { Check, Layers } from "lucide-react";
import { Search, ChevronDown } from "lucide-react";
import { useState } from "react";
import { twMerge } from "tailwind-merge";

function SearchableSelect({
  defaultOption,
  selectedOption = defaultOption,
  options,
  selectAction,
  search = true,
  className,
}) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          className={twMerge(
            "flex h-11 w-full items-center justify-between rounded-lg border border-white/10 bg-[#0D0E12] px-3 text-sm text-white outline-none transition  focus:border-[#00d2ff]/60 sm:w-56",
            isOpen && "border-[#00d2ff]/60",
            className,
          )}
        >
          <span className="truncate">
            {options.find(({ slug }) => slug === selectedOption).name}
          </span>
          <ChevronDown className="h-4 w-4 text-[#777b89]" />
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        sideOffset={8}
        className="w-[290px] z-49 rounded-2xl border border-[#00d2ff]/40 bg-[#0A1018] p-3 text-white shadow-[0_0_30px_rgba(0,210,255,0.12)]"
      >
        <Command className="flex w-full flex-col gap-2 bg-transparent">
          {search && (
            <div className="flex items-center rounded-lg border border-white/15 bg-[#0D141F] px-3 focus-within:border-[#00d2ff]/60">
              <Search className="mr-2.5 h-4 w-4 shrink-0 text-[#777b89]" />
              <Command.Input
                placeholder="Search technology..."
                className="h-10 w-full bg-transparent text-sm text-white outline-none placeholder:text-[#777b89]"
              />
            </div>
          )}
          <Command.List className="max-h-[290px] overflow-y-auto pr-1 custom-scrollbar">
            <Command.Empty className="py-6 text-center text-sm text-[#777b89]">
              No technology found.
            </Command.Empty>

            <Command.Group className="flex flex-col gap-1">
              {/* <Command.Item
                value="all"
                onSelect={() => {
                  selectAction("");
                  setIsOpen(false);
                }}
                className={`flex cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-sm transition-colors data-[selected='true']:bg-white/[0.08] ${
                  selectedOption === defaultOption
                    ? "bg-[#00d2ff]/15 text-[#00d2ff]"
                    : "text-white hover:bg-white/[0.06]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Layers className="h-4 w-4 text-[#c9cbd5]" />
                  <span>All Technologies</span>
                </div>
                {selectedOption === defaultOption && (
                  <Check className="h-4 w-4 text-[#00d2ff]" />
                )}
              </Command.Item> */}

              {options.map(({ name, icon, slug }) => {
                const isSelected = selectedOption === slug;
                const isDefault = defaultOption === slug;
                //   const techk = technologiesData.find(
                //     ({ name }) => name === tech,
                //   );

                return (
                  <Command.Item
                    key={name}
                    value={name}
                    onSelect={() => {
                      selectAction(slug);

                      setIsOpen(false);
                    }}
                    className={`flex cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-sm transition-colors data-[selected='true']:bg-[#00d2ff]/15 ${
                      isSelected
                        ? "bg-gradient-to-r from-[#00d2ff]/20 to-[#00d2ff]/10 font-medium text-white"
                        : "text-[#e2e8f0] hover:bg-white/[0.06]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {/* <span className="flex h-5 w-5 items-center justify-center rounded bg-white/10 text-[10px] font-bold text-[#00d2ff]">
                                  {tech.slice(0, 2).toUpperCase()}
                                </span> */}
                      <div className="h-4 w-4">{icon && icon}</div>
                      {/* <svg className="h-4 w-4" {...icon.props}>{icon.children}</svg> */}
                      <span
                        className={isDefault && isSelected && "text-primary"}
                      >
                        {name}
                      </span>
                    </div>

                    {isSelected && <Check className="h-4 w-4 text-[#00d2ff]" />}
                  </Command.Item>
                );
              })}
            </Command.Group>
          </Command.List>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

export default SearchableSelect;
