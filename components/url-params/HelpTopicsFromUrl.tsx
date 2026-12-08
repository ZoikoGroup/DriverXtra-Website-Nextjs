"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import HelpTopics from "@/components/insurance-help/HelpTopics";
import { isHelpTopicId } from "@/components/insurance-help/data";

function Inner() {
  const params = useSearchParams();
  const topic = params.get("topic") ?? undefined;
  return <HelpTopics initialTopic={isHelpTopicId(topic) ? topic : undefined} />;
}

/** Reads the URL query string in the browser so the page itself can be a static export. */
export default function HelpTopicsFromUrl() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  );
}
