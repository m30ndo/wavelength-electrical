"use client";
import { use } from "react";
import { DocEditor } from "@/components/hub/DocEditor";
export default function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  return <DocEditor kind="invoice" id={id} />;
}
