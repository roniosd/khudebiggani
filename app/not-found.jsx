"use client";

import { SITE_HOME } from "@/routes/ReaderRoute";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-6">
      <div className="mt-10 mb-10 opacity-70">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          className="w-24 h-24 mx-auto stroke-gray-400"
        >
          <path
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 9v3.75m0 3.75h.007v.008H12V16.5Zm9-4.5a9 9 0 11-18 0 9 9 0 0118 0Z"
          />
        </svg>
      </div>
      <h2 className="text-4xl font-bold mb-3 text-gray-900 dark:text-gray-100">
        Page Not Found
      </h2>

      <p className="text-lg text-gray-600 dark:text-gray-400 mb-6 max-w-md">
        Sorry, we couldn&#39;t find the page you&#39;re looking for. It might
        have been moved or deleted.
      </p>

      <div className="flex items-center gap-4">
        <Link
          href={SITE_HOME}
          className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow transition"
        >
          Return Home
        </Link>

        <Link
          href="/"
          onClick={(e) => {
            e.preventDefault();
            window.history.back();
          }}
          className="px-5 py-2.5 bg-gray-800 hover:bg-gray-700 text-white rounded-lg shadow transition"
        >
          Go Back
        </Link>
      </div>
    </div>
  );
}
