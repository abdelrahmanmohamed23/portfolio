"use client";

import { useSearchParams } from "next/navigation";

export default function useMergedParams() {
  const params = useSearchParams();
  return ()=>{
    return new URLSearchParams(params.toString());
  }
}
