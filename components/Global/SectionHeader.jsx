import Link from "next/link";

export const SectionHeader = ({
  title = "",
  url = null,
  children = null,
  length = 0,
  content = 0,
  isShowSubtitle = false,
  className = "",
}) => {
  return (
    /* Stays a single row on every width. It used to be flex-col below lg,
       which put "আরো দেখুন" on its own line and cost ~48px of vertical
       space in each of the eight home sections. The lg layout is unchanged. */
    <div
      className={`flex flex-row items-center justify-between gap-3 px-4 py-3 lg:px-5 lg:py-4 ${className}`}
    >
      {/* Left side */}
      <div className="min-w-0 flex-1 text-left">
        <div className="flex min-w-0 items-center gap-3">
          {/* Was a fixed text-3xl with whitespace-nowrap, so long Bangla
              titles pushed past the edge of the screen. */}
          <h1 className="text-[#383838] font-Hind truncate text-xl font-semibold sm:text-2xl lg:text-3xl">
            {title}
          </h1>
          {children && (
            <div className="h-0.5 bg-[#7B7C7C30] flex-1 rounded"></div>
          )}
        </div>

        {isShowSubtitle && length > 0 && (
          <h2 className="text-[#445371] text-xs font-lato mt-1 sm:text-sm">
            Showing 1 to {Math.min(content, length)} of {length}
          </h2>
        )}
      </div>

      {/* Right side */}
      {children
        ? children
        : url && (
            <Link
              href={url}
              title={`See All ${title}`}
              className="shrink-0 whitespace-nowrap rounded-sm border border-[#107EC2] px-3 py-1.5 text-sm font-medium text-[#676767] lg:px-5 lg:py-2 lg:text-base"
            >
              আরো দেখুন
            </Link>
          )}
    </div>
  );
};
