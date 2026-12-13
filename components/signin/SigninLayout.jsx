import { AuthHeader } from "../Application/Admin/AuthHeader";
import { Footer } from "../Application/Admin/Footer";
import { LoginContent } from "./LoginContent";
import { LoginFormIputs } from "./LoginFormInputs";
import { SignInHeader } from "./SigninHeader";

export const SignLayout = ({
  form,
  isForget,
  setIsForget,
  isPending,
  onSubmit,
  fors,
}) => {
  return (
    <section className="min-h-screen bg-slate-50   dark:bg-slate-500">
      {/* Header */}
      <AuthHeader />

      {/* Main Content */}
      <div className="flex items-center justify-center px-5 py-5 min-h-[80vh] ">
        <div className="grid w-full max-w-6xl overflow-hidden rounded-3xl border border-slate-200 bg-white dark:bg-card shadow-2xl lg:grid-cols-2">
          {/* Left Side */}
          <LoginContent fors={fors} />

          {/* Right Side Form */}
          <div className="flex items-center justify-center p-6 md:p-10">
            <div className="w-full max-w-md">
              <SignInHeader />

              <LoginFormIputs
                {...{
                  form,
                  isForget,
                  setIsForget,
                  isPending,
                  onSubmit,
                }}
              />
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </section>
  );
};
