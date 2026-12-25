"use client";

import Link from "next/link";

export default function TechnologiesGrid({ technologies }) {
  console.log(technologies)
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(130px,1fr))] auto-rows-30 justify-between gap-2 md:col-span-2 md:order-1">
      {technologies.map((element, index) => (
        <Link
          href={`/projects?technology=${element.slug}`}
          key={index}
          className="flex flex-col items-center justify-center border-white/10 border transition-[opacity, transform] duration-1500 ease-out  rounded-lg gap-2"
        >
          <div   className="w-16 h-16 " >{element.icon}</div>
          {/* <svg
            {...element.icon.props}
            className="w-16 h-16 "
            style={
              element.icon.scaleValue
                ? { transform: `scale(${element.icon.scaleValue})` }
                : {}
            }
          >
            {element.icon.children}
          </svg> */}
          <p className="">{element.name}</p>
        </Link>
      ))}
    </div>
  );
}
