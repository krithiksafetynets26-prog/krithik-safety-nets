export default function Loading() {
  return (
    <div className="min-h-[50vh] w-full flex flex-col items-center justify-center gap-4 bg-[#FAFAFA] select-none">
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 border-4 border-[#E5E7EB] rounded-full"></div>
        <div className="absolute inset-0 border-4 border-[#8BC34A] border-t-transparent rounded-full animate-spin"></div>
      </div>
      <span className="text-xs font-bold text-[#4B5563] uppercase tracking-widest animate-pulse">
        Loading Page...
      </span>
    </div>
  );
}
