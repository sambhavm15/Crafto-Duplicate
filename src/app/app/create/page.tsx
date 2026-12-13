import type { Metadata } from "next";
import { Editor } from "@/components/app/Editor";
import { BLANK_TEMPLATE } from "@/lib/templates";

export const metadata: Metadata = { title: "Create your own" };

export default function CreatePage() {
  return (
    <>
      <h1 className="text-2xl font-bold">Create your own</h1>
      <p className="mb-5 text-muted">Write your own quote, wish or suvichar and put your name on it.</p>
      <Editor template={BLANK_TEMPLATE} />
    </>
  );
}
