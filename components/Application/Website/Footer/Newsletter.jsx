"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { useFormMutation } from "@/hooks/useFormMutation";

export const Newsletter = () => {
  const [email, setEmail] = useState("");

  const mutationFn = async (values) => {
    const { data } = await axios.post("/api/subscription/add", values);
    return data;
  };

  const { mutate, isPending, isSuccess } = useFormMutation(mutationFn);

  const handleSubmit = (e) => {
    e.preventDefault();
    mutate({ email });
  };
  useEffect(() => {
    isSuccess && setEmail("");
  }, [isSuccess]);

  return (
    <div className="lg:col-span-2">
      <h3 className="mb-3 text-lg font-semibold text-[#131045] lg:mb-6">
        আমাদের সাথে থাকুন সাবস্ক্রাইব করে
      </h3>

      <p className="mb-4 text-sm font-medium text-[#7B7C7C] sm:text-base">
        বই আমাদের অবসরের সঙ্গী, আমাদের সুখ ও দুঃখের সঙ্গী। বই আমাদের দেয় আনন্দ,
        খুলে দেয় আমাদের জ্ঞানের চোখ।
      </p>

      <form onSubmit={handleSubmit} className="flex gap-2 lg:gap-4">
        <Input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="আপনার ইমেইল লিখুন"
          required
          className="min-w-0 rounded bg-[#F3F3F3] text-base placeholder:text-[#A4A4A4]"
        />

        <button
          type="submit"
          disabled={isPending}
          className="shrink-0 rounded bg-[#F04A3F] px-4 py-2 text-sm whitespace-nowrap text-white transition-colors hover:bg-red-600 disabled:opacity-50"
        >
          {isPending ? "Submitting..." : "Subscribe"}
        </button>
      </form>
    </div>
  );
};
