const content = {
  admin: {
    badge: "Admin Dashboard",
    title: "Manage Your\nBusiness Smarter",
    description:
      "Monitor sales, manage users, track orders, and oversee every part of your platform from one powerful dashboard.",
    gradient: "from-indigo-600 via-blue-600 to-cyan-500",
  },

  author: {
    badge: "Author Portal",
    title: "Share Your\nStories With Readers",
    description:
      "Publish books, manage manuscripts, monitor sales, and connect with readers through a simple and professional workspace.",
    gradient: "from-emerald-600 via-green-600 to-teal-500",
  },

  publisher: {
    badge: "Publisher Panel",
    title: "Publish &\nGrow Your Catalog",
    description:
      "Manage authors, organize publications, track performance, and grow your publishing business with ease.",
    gradient: "from-violet-600 via-fuchsia-600 to-pink-500",
  },
};

export const LoginContent = ({ fors: role = "admin" }) => {
  const data = content[role] || content.admin;

  return (
    <div
      className={`relative hidden overflow-hidden bg-linear-to-br ${data.gradient} p-10 lg:flex lg:flex-col lg:justify-between`}
    >
      {/* Background Glow */}
      <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

      <div className="relative z-10 max-w-lg">
        <span className="inline-flex rounded-full bg-white/20 px-4 py-1 text-sm font-medium text-white backdrop-blur">
          {data.badge}
        </span>

        <h2 className="mt-6 whitespace-pre-line text-5xl font-bold leading-tight text-white">
          {data.title}
        </h2>

        <p className="mt-5 text-lg leading-8 text-white/90">
          {data.description}
        </p>
      </div>

      <div className="relative z-10 text-sm text-white/70">
        Secure • Fast • Reliable
      </div>
    </div>
  );
};
