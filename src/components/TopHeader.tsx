export default function TopHeader() {
  return (
    <header className="flex items-center justify-center bg-[#141414] py-2 px-4">
      <p className="text-white text-xs sm:text-sm md:text-base text-center leading-relaxed">
        <span className="font-semibold">New season coming!</span>{" "}
        <span className="text-yellow-400">Discount 10%</span> for all products!{" "}
        <span className="underline hover:text-yellow-400 transition-colors cursor-pointer">
          Checkout Now!
        </span>
      </p>
    </header>
  );
}
