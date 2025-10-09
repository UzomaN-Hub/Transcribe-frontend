"use client";

import dynamic from "next/dynamic";

// Dynamically import the Record component client-side only
const Record = dynamic(() => import("@/app/components/UI/record"), {
  ssr: false, // ✅ prevents server-side rendering
  loading: () => (
    <div className="text-gray-300 text-center mt-10">
      Loading recorder...
    </div>
  ),
});

export default function RecordPage() {
  return (
    <div className="max-w-md mx-auto py-10">
      <Record />
    </div>
  );
}
