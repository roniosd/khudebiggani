import Link from "next/link";

function MainLayout({ children }) {
  return (
    <>
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <Link href="/" className="text-xl font-bold text-slate-900">ক্ষুদে বিজ্ঞানী</Link>
          <nav aria-label="প্রধান নেভিগেশন" className="flex gap-5 text-sm text-slate-700">
            <Link href="/blog">ব্লগ</Link>
            <Link href="/category">বিষয়াবলী</Link>
            <Link href="/gallery">গ্যালারি</Link>
            <Link href="/contact">যোগাযোগ</Link>
          </nav>
        </div>
      </header>
      <main id="main-content">{children}</main>
      <footer className="mt-16 border-t bg-slate-950 text-slate-300">
        <div className="mx-auto max-w-7xl px-4 py-8 text-sm">© {new Date().getFullYear()} ক্ষুদে বিজ্ঞানী</div>
      </footer>
    </>
  );
}

export default MainLayout;
