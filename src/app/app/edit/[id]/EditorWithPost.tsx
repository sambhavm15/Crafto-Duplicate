"use client";

import { useSearchParams } from "next/navigation";
import { Editor } from "@/components/app/Editor";
import { getTemplate } from "@/lib/templates";

export function EditorWithPost({ id }: { id: string }) {
  const post = useSearchParams().get("post");
  const template = getTemplate(id)!;
  return <Editor template={template} postId={post} />;
}
