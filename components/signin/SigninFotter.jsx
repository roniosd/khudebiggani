import Link from "next/link";

export const SignInFotter = ({
  link,
  isSignup = false,
  activeTab,
  setActiveTab,
}) => {
  return (
    <div className="mt-6 space-y-3 text-center">
      {activeTab === "Login with Email" && (
        <button
          type="button"
          onClick={() => setActiveTab("Forget Password")}
          className="cursor-pointer rounded-md text-sm font-semibold text-[#1d58ae] underline-offset-4 transition-colors hover:text-[#102f68] hover:underline focus-visible:ring-[3px] focus-visible:ring-[#2864c2]/40 focus-visible:outline-none sm:text-base dark:text-blue-300"
        >
          পাসওয়ার্ড ভুলে গেছেন?
        </button>
      )}

      {link && (
        <p className="text-sm text-slate-600 sm:text-base dark:text-slate-400">
          {isSignup ? "আগে থেকেই একাউন্ট আছে?" : "একাউন্ট নেই?"}{" "}
          <Link
            href={link}
            className="rounded-md font-semibold text-[#1d58ae] underline-offset-4 transition-colors hover:text-[#102f68] hover:underline focus-visible:ring-[3px] focus-visible:ring-[#2864c2]/40 focus-visible:outline-none dark:text-blue-300"
          >
            {isSignup ? "লগইন করুন" : "একাউন্ট খুলুন"}
          </Link>
        </p>
      )}
    </div>
  );
};
