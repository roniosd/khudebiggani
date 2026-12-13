import { Form } from "@/components/ui/form";
import CustomFormField from "../Application/CustomFormField";
import { Button } from "../ui/button";
import { CiLogin } from "react-icons/ci";
import ButtonWithLoading from "../Application/ButtonWithLoading";

export const LoginFormIputs = ({
  form,
  onSubmit,
  isForget,
  setIsForget,
  isPending,
}) => {
  return (
    <Form {...form}>
      <form onSubmit={onSubmit} className="space-y-6">
        <CustomFormField
          form={form}
          label={isForget ? "Phone, Email or Username" : "Username"}
          name={isForget ? "email_or_phone" : "username"}
          placeholder={`Enter ${
            isForget ? "phone, email or username" : "your username"
          }`}
        />

        {!isForget && (
          <CustomFormField
            form={form}
            label="Password"
            name="password"
            type="password"
            placeholder="Enter your password"
          />
        )}

        {isForget && (
          <CustomFormField type="hidden" form={form} name="isAdmin" />
        )}

        {!isForget && (
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-slate-600">
              <input type="checkbox" className="rounded border-slate-300" />
              Remember me
            </label>

            <button
              type="button"
              onClick={() => setIsForget(true)}
              className="font-medium text-indigo-600 transition hover:text-indigo-700 hover:underline"
            >
              Forgot password?
            </button>
          </div>
        )}

        <div className="flex gap-4">
          {isForget && (
            <Button
              onClick={() => setIsForget(false)}
              type="button"
              variant="outline"
              className="h-12 w-1/2 rounded-xl"
            >
              Cancel
            </Button>
          )}

          <ButtonWithLoading
            className={`h-12 rounded-xl bg-indigo-600 text-sm font-semibold hover:bg-indigo-700 ${
              isForget ? "w-1/2" : "w-full"
            }`}
            isPending={isPending}
            type="submit"
            title={isForget ? "Confirm" : "Login"}
            icon={<CiLogin />}
          />
        </div>
      </form>
    </Form>
  );
};
