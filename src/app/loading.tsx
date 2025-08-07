export default function Loading() {
  return (
    <div className="fixed inset-0 bg-background flex items-center justify-center z-50">
      <div className="relative">
        <div className="w-20 h-20 border-4 border-primary-500/20 rounded-full animate-spin border-t-primary-500" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full animate-pulse" />
        </div>
      </div>
    </div>
  );
}