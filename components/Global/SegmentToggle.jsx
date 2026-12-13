const ToggleButtonGroup = ({
  value,
  onChange,
  options = [],
  className = "",
}) => {
  return (
    <div
      className={`grid rounded-[12px] border border-[#E8EAF2] bg-[#F8F9FC] p-1 dark:border-slate-700 dark:bg-slate-900 gap-2 ${
        options.length > 2 ? "grid-cols-3" : "sm:grid-cols-2"
      } ${className}`}
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => {
            onChange(option.value);
            option.onClick?.();
          }}
          className={`h-12 rounded-[10px] text-sm lg:text-base font-semibold transition ${
            value === option.value
              ? "bg-white text-violet-600 shadow-sm dark:bg-slate-800 dark:text-violet-400"
              : "text-slate-500 hover:bg-white hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
};

export default ToggleButtonGroup;
