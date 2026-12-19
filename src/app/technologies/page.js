import technologies from "@/features/technologies/data/technologies.data";
import { Code2 } from "lucide-react";
import TechnologiesGrid from "@/features/technologies/components/TechnologiesGrid";
import TechnologiesFilters from "@/features/technologies/components/TechnologiesFilters";
import Fuse from "fuse.js";
import EmptyState from "@/components/EmptyState";
import TechnologiesSearch from "@/features/technologies/components/TechnologiesSearch";

export const metadata = {
  title: "Technologies | Abdelrahman Mohamed",
  description: "Explore the technologies and tools I work with.",
};

export default async function TechnologiesPage({ searchParams }) {
  const params = await searchParams;
  const activeCategory = params?.category || "all";
  const search = params?.q || "";

  //   const [activeCategory, setActiveCategory] = useState("All");
  const fuse = new Fuse(technologies, {
    keys: ["name", "category"],
    threshold: 0.18,
    ignoreLocation: true,
  });
  const categories = ["all", "frontend", "backend", "tools"];

  const searchedT = fuse.search(search).map((res) => res.item);

  const filteredTechnologies =
    activeCategory === "all"
      ? searchedT
      : searchedT.filter((technology) => {
          return technology.category === activeCategory;
        });
  console.log(filteredTechnologies);
  return (
    <section id="technologies-section" className="pt-12 md:pt-16">
      {/* Header */}
      <div className="mb-10">
        <div className="flex items-center gap-2 text-primary font-semibold mb-3">
          <Code2 size={18} />
          <span>MY TECH STACK</span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
          Technologies I <span className="text-primary">Work With</span>
        </h1>

        <p className="text-text-secondary max-w-2xl leading-relaxed">
          Explore the technologies, tools and frameworks I use to build modern,
          scalable and high-performance applications.
        </p>
      </div>

      <div className="w-full flex justify-between flex-col lg:flex-row  lg:items-center gap-6 ">
        <TechnologiesSearch />
        <TechnologiesFilters
          categories={categories}
          activeCategory={activeCategory}
        />
      </div>

      <div className="flex items-center justify-between mt-9 mb-5">
        <h2 className="font-semibold text-lg">Explore my stack</h2>

        <span className="text-sm text-text-secondary">
          {filteredTechnologies.length} Technologies
        </span>
      </div>

      {filteredTechnologies.length === 0 ? (
        <EmptyState entityName="technologies" />
      ) : (
        <TechnologiesGrid technologies={filteredTechnologies} />
      )}
    </section>
  );
}
