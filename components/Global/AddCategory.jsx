"use client";

import { useState } from "react";

export default function AddCategory({ onCreated }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ nameinBangla: "", nameinEnglish: "" });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    const nameinBangla = form.nameinBangla.trim();
    const nameinEnglish = form.nameinEnglish.trim();
    if (!nameinBangla || !nameinEnglish) return;
    setSaving(true);
    setError("");
    try {
      const slug = nameinEnglish.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || nameinBangla;
      const response = await fetch("/api/category/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nameinBangla, nameinEnglish, slug, categoryType: "book", status: 1, img: "", isIconCategory: false }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message || "Category তৈরি করা যায়নি।");
      const options = await fetch("/api/options?model=category").then((res) => res.json());
      onCreated?.(options?.data || []);
      setForm({ nameinBangla: "", nameinEnglish: "" });
      setOpen(false);
    } catch (error) {
      setError(error.message || "Category তৈরি করা যায়নি।");
    } finally {
      setSaving(false);
    }
  };

  return <>
    <button type="button" onClick={() => setOpen(true)} className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-violet-200 text-xl font-semibold text-violet-700 hover:bg-violet-50" aria-label="Add category">+</button>
    {open && <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <form onSubmit={submit} className="w-full max-w-md rounded-2xl bg-white p-5 shadow-xl">
        <div className="flex items-center justify-between"><h2 className="text-lg font-bold">নতুন Category যোগ করুন</h2><button type="button" onClick={() => setOpen(false)} className="text-2xl text-slate-400">×</button></div>
        <input value={form.nameinBangla} onChange={(event) => setForm((current) => ({ ...current, nameinBangla: event.target.value }))} placeholder="Category name (বাংলা)" className="mt-4 h-11 w-full rounded-xl border px-4" autoFocus />
        <input value={form.nameinEnglish} onChange={(event) => setForm((current) => ({ ...current, nameinEnglish: event.target.value }))} placeholder="Category name (English)" className="mt-3 h-11 w-full rounded-xl border px-4" />
        {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
        <div className="mt-4 flex justify-end gap-2"><button type="button" onClick={() => setOpen(false)} className="rounded-lg border px-4 py-2">Cancel</button><button type="submit" disabled={saving} className="rounded-lg bg-violet-600 px-4 py-2 font-semibold text-white disabled:opacity-50">{saving ? "Saving..." : "Add Category"}</button></div>
      </form>
    </div>}
  </>;
}
