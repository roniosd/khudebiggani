import { CiLogin } from "react-icons/ci";
import { FiSend } from "react-icons/fi";
import ButtonWithLoading from "../Application/ButtonWithLoading";
import CustomFormField from "../Application/CustomFormField";
import { Button } from "../ui/button";

const TABS = [
  { id: "Login with Email", short: "ইমেইল", full: "ইমেইল দিয়ে লগইন" },
  { id: "Login with Mobile", short: "মোবাইল", full: "মোবাইল দিয়ে লগইন" },
];

const labelClass = "text-sm font-medium text-slate-700 sm:text-base dark:text-slate-200";

export const SignInInputs = ({
  isPending,
  form,
  activeTab,
  setActiveTab,
  isHeader = true,
  inModel,
}) => {
  const isEmail = activeTab === "Login with Email";
  const isForget = activeTab === "Forget Password";

  return (
    <>
      {!inModel && isHeader && !isForget ? (
        <div
          role="tablist"
          aria-label="লগইন করার পদ্ধতি"
          className="mb-6 grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800"
        >
          {TABS.map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                role="tab"
                type="button"
                key={tab.id}
                aria-selected={selected}
                aria-controls="signin-fields"
                onClick={() => setActiveTab(tab.id)}
                className={`cursor-pointer rounded-lg px-3 py-3 text-sm font-semibold transition-colors focus-visible:ring-[3px] focus-visible:ring-[#2864c2]/40 focus-visible:outline-none sm:text-base ${
                  selected
                    ? "bg-white text-[#1d58ae] shadow-sm dark:bg-slate-900"
                    : "text-slate-500 hover:text-[#1d58ae] dark:text-slate-400"
                }`}
              >
                <span className="min-[380px]:hidden">{tab.short}</span>
                <span className="hidden min-[380px]:inline">{tab.full}</span>
              </button>
            );
          })}
        </div>
      ) : (
        !inModel && (
          <p className="mb-6 rounded-xl bg-blue-50 p-4 text-sm leading-6 text-slate-700 sm:text-base dark:bg-slate-800 dark:text-slate-200">
            যে ইমেইল বা মোবাইল নম্বর দিয়ে একাউন্ট খোলা হয়েছিল সেটি লিখুন। পাসওয়ার্ড
            রিসেট করার নির্দেশনা সেখানে পাঠিয়ে দেওয়া হবে।
          </p>
        )
      )}

      <div id="signin-fields" className="space-y-5 sm:space-y-6">
        {isForget && (
          <CustomFormField
            form={form}
            label="ইমেইল বা মোবাইল নম্বর"
            labelClassName={labelClass}
            name="email_or_phone"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="hello@bookmark.com.bd / 01XXXXXXXXX"
          />
        )}

        {isEmail && (
          <>
            <CustomFormField
              form={form}
              label="ইমেইল"
              labelClassName={labelClass}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              placeholder="hello@bookmark.com.bd"
            />
            <CustomFormField
              form={form}
              label="পাসওয়ার্ড"
              labelClassName={labelClass}
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
            />
          </>
        )}

        {!isEmail && !isForget && (
          <CustomFormField
            form={form}
            label="মোবাইল নম্বর"
            labelClassName={labelClass}
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            maxLength={14}
            placeholder="01XXXXXXXXX"
            description="এই নম্বরে ৬ ডিজিটের একটি কোড পাঠানো হবে।"
          />
        )}

        <div className="flex flex-col-reverse gap-3 pt-1 sm:flex-row sm:items-center">
          {isForget && (
            <Button
              onClick={() => setActiveTab("Login with Email")}
              type="button"
              variant="outline"
              className="h-12 w-full rounded-xl sm:w-1/2"
            >
              ফিরে যান
            </Button>
          )}
          <ButtonWithLoading
            className={`h-12 w-full rounded-xl bg-[#2864c2] text-base font-semibold shadow-lg shadow-blue-200 transition-transform hover:bg-[#1d58ae] active:scale-[.99] dark:shadow-none ${
              isForget ? "sm:w-1/2" : ""
            }`}
            isPending={isPending}
            type="submit"
            title={
              isEmail ? "লগইন করুন" : isForget ? "রিসেট লিংক পাঠান" : "কোড পাঠান"
            }
            icon={isEmail ? <CiLogin size={18} /> : <FiSend size={16} />}
          />
        </div>
      </div>
    </>
  );
};
