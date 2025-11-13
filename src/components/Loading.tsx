export default function LoadingPage() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="text-center space-y-6">
        {/* Animated Logo/Spinner */}
        <div className="relative">
          <div className="w-20 h-20 border-4 border-[#F2F2F2] border-t-[#141414] rounded-full animate-spin mx-auto"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 bg-[#141414] rounded-full"></div>
          </div>
        </div>

        {/* Loading Text */}
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold text-[#141414] font-['Clash_Grotesk']">
            Loading Product
          </h2>
          <p className="text-[#666666] text-sm font-['Clash_Grotesk']">
            Please wait while we prepare your shopping experience
          </p>
        </div>

        {/* Progress Bar */}
        <div className="w-64 mx-auto">
          <div className="w-full h-1 bg-[#F2F2F2] rounded-full overflow-hidden">
            <div className="h-full bg-[#141414] rounded-full animate-pulse w-3/4"></div>
          </div>
        </div>

        {/* Loading Dots */}
        <div className="flex justify-center gap-1">
          {[1, 2, 3].map((dot) => (
            <div
              key={dot}
              className="w-2 h-2 bg-[#141414] rounded-full animate-bounce"
              style={{ animationDelay: `${dot * 0.1}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
