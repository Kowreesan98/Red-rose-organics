export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-brand-900">
      <div className="flex flex-col items-center gap-4">
        <div className="h-14 w-14 rounded-full border-4 border-brand-600 border-t-gold-400 animate-spin" />
        <p className="font-playfair text-lg text-white/70">Loading Redrose Organics...</p>
      </div>
    </div>
  );
}
