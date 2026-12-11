"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { browserClient } from "@/lib/supabase";
export default function NewQuote() {
  const router = useRouter();
  const [err, setErr] = useState("");
  useEffect(() => {
    browserClient().from("quotes").insert({}).select("id").single().then(({ data, error }) => {
      if (error) setErr(error.message); else router.replace(`/hub/quotes/${data.id}`);
    });
  }, [router]);
  return <p className={err ? "err" : ""}>{err || "Creating quote…"}</p>;
}
