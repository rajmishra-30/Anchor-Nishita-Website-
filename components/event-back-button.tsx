"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

export function EventBackButton() {
  const router = useRouter();

  function goBack() {
    if (window.history.length > 1) {
      router.back();
      return;
    }

    router.push("/#experiences");
  }

  return (
    <button className="event-back-button" type="button" onClick={goBack} aria-label="Go back to the previous page">
      <ArrowLeft size={15} />
      <span>Back</span>
    </button>
  );
}
