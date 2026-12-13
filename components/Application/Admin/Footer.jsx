export const Footer = () => {
  return (
    <footer className="w-full border-t border-border bg-background/80 backdrop-blur-sm py-4 px-4 md:px-8 lg:px-20 fixed mt-10 bottom-0">
      <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-sm">
        {/* Left Side */}
        <div className="text-muted-foreground text-center md:text-left">
          © {new Date().getFullYear()}{" "}
          <span className="font-semibold text-foreground">
            Bookmark Admin Panel
          </span>
          . All rights reserved.
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-2 text-muted-foreground">
          <span>Powered by</span>

          <span className="font-medium text-foreground">Softbin</span>
        </div>
      </div>
    </footer>
  );
};
