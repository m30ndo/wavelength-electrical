"use client";
import { use } from "react";
import { notFound } from "next/navigation";
import { resourceByKey } from "@/lib/resources";
import { ResourceForm } from "@/components/hub/ResourceForm";
export default function Page({ params }: { params: Promise<{ resource: string; id: string }> }) {
  const p = use(params);
  const r = resourceByKey(p.resource);
  if (!r) notFound();
  return <ResourceForm r={r} id={decodeURIComponent(p.id)} />;
}
