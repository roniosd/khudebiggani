import { JsonLd } from "@/components/Global/JsonLd";
import { organizationSchema, webSiteSchema } from "@/lib/schema";

const site = { siteName: "ক্ষুদে বিজ্ঞানী", siteTitle: "বিজ্ঞানের সহজ পাঠ" };

export const metadata = {
  title: "ক্ষুদে বিজ্ঞানী | বিজ্ঞানের সহজ পাঠ",
  description: "বাংলা ভাষায় বিজ্ঞান, প্রযুক্তি, উদ্ভাবন ও জ্ঞানচর্চার নির্ভরযোগ্য প্ল্যাটফর্ম।",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <JsonLd data={organizationSchema(site)} />
      <JsonLd data={webSiteSchema(site)} />
      <section className="mx-auto max-w-7xl px-4 py-20 text-center">
        <p className="mb-3 text-sm font-medium text-blue-600">জ্ঞান, কৌতূহল ও আবিষ্কারের ঠিকানা</p>
        <h1 className="text-4xl font-bold tracking-tight text-slate-950 sm:text-6xl">ক্ষুদে বিজ্ঞানী</h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">বাংলা ভাষায় বিজ্ঞান, প্রযুক্তি, উদ্ভাবন এবং জ্ঞানচর্চার সহজ ও নির্ভরযোগ্য প্ল্যাটফর্ম।</p>
      </section>
    </>
  );
}
