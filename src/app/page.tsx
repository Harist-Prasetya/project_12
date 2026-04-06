"use client";

import dynamic from "next/dynamic";

const ScrollSequence = dynamic(
  () => import("@/components/ScrollSequence"),
  { ssr: false }
);

export default function Home() {
  return (
    <ScrollSequence />
  );
}
