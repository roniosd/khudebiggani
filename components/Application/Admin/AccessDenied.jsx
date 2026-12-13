import { ADMIN_DASHBORD } from "@/routes/AdminPanelRoute";
import { ShieldAlert, ArrowLeft, LockKeyhole } from "lucide-react";
import Link from "next/link";

export default function AccessDenied() {
  return (
    <div className="w-full min-h-[90vh] flex items-center justify-center px-4 py-10">
      <div className="relative overflow-hidden max-w-2xl w-full rounded-3xl border border-white/10 bg-white shadow-2xl">
        {/* Top Gradient */}
        <div className="h-2 w-full bg-linear-to-r from-red-500 via-orange-400 to-red-500" />

        <div className="px-8 py-10 text-center">
          {/* Icon */}
          <div className="relative flex justify-center mb-7">
            <div className="absolute w-24 h-24 bg-red-100 rounded-full blur-2xl opacity-70" />

            <div className="relative w-20 h-20 rounded-2xl bg-linear-to-br from-red-500 to-red-400 flex items-center justify-center shadow-lg">
              <ShieldAlert className="w-10 h-10 text-white" />
            </div>
          </div>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-red-50 text-red-600 border border-red-100 px-4 py-1.5 rounded-full text-sm font-medium mb-5">
            <LockKeyhole className="w-4 h-4" />
            Restricted Access
          </div>

          {/* Title */}
          <h1 className="text-3xl font-bold text-gray-800 mb-3">
            Access Denied
          </h1>

          {/* Description */}
          <p className="text-gray-500 leading-7 text-sm md:text-base max-w-md mx-auto">
            You don’t have permission to view this page or perform this action.
            Please contact your administrator if you believe this is an error.
          </p>

          {/* Actions */}
          <div className="flex items-center justify-center gap-3 mt-8 flex-wrap">
            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-red-500 hover:bg-red-600 text-white font-medium transition-all duration-200 shadow-md hover:shadow-lg"
            >
              <ArrowLeft className="w-4 h-4" />
              Go Back
            </button>

            <Link
              href={ADMIN_DASHBORD}
              className="px-5 py-3 rounded-xl border border-gray-200 hover:border-gray-300 bg-white text-gray-700 font-medium transition-all duration-200"
            >
              Dashboard
            </Link>
          </div>
        </div>

        {/* Bottom Decorative Blur */}
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-red-100 rounded-full blur-3xl opacity-40" />
      </div>
    </div>
  );
}
