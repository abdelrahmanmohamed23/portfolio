import { SearchX } from "lucide-react";

function EmptyState({ entityName }) {
  return (
    <div className="flex flex-col items-center justify-center py-10 lg:py-8 text-center">
      <div className="flex size-24 lg:size-20 items-center justify-center rounded-[26px] border border-cyan-400/20 bg-[#10202B]">
        <SearchX className="size-10 lg:size-9 text-primary" strokeWidth={2} />
      </div>

      <h2 className="mt-5 text-xl lg:text-2xl font-semibold text-white">
        No {entityName} found
      </h2>

      <p className="mt-3 text-base lg:text-lg text-gray-400 max-w-xl px-4">
        We couldn't find any {entityName} matching your search
      </p>
    </div>
  );
}

export default EmptyState;
