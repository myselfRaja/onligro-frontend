export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#4A148C] via-[#3A0F70] to-[#1A1A1A]">
      
      {/* Animated Logo */}
      <div className="relative">
        <div className="w-24 h-24 rounded-3xl bg-white/10 backdrop-blur-md flex items-center justify-center shadow-2xl border border-white/20 animate-pulse">
          <span className="text-5xl font-bold text-[#FFD700] drop-shadow-lg">O</span>
        </div>
        <div className="absolute inset-0 rounded-3xl border-2 border-[#FFD700]/40 animate-ping"></div>
      </div>
      
      {/* Brand name */}
      <h1 className="mt-8 text-3xl font-bold text-white tracking-wider">
        Onligro
      </h1>
      <p className="mt-1 text-xs text-white/50 uppercase tracking-widest">
        Salon Management software
      </p>
      
      {/* Loading dots */}
      <div className="mt-8 flex gap-2">
        <div className="w-2.5 h-2.5 bg-[#FFD700] rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
        <div className="w-2.5 h-2.5 bg-[#FFD700] rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
        <div className="w-2.5 h-2.5 bg-[#FFD700] rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
      </div>
      
    </div>
  );
}