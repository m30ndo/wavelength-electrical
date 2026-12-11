"use client";
import { use } from "react";
import { notFound } from "next/navigation";
import { resourceByKey } from "@/lib/resources";
import { ResourceList } from "@/components/hub/ResourceList";
export default function Page({ params }: { params: Promise<{ resource: string }> }) {
  const r = resourceByKey(use(params).resource);
  if (!r) notFound();
  return <ResourceList r={r} />;
}
