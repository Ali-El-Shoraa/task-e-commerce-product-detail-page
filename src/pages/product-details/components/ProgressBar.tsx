export default function ProgressBar({ percentage }: { percentage: number }) {
  return (
    <div className="w-full h-2 bg-[#E4E9EE] rounded-full overflow-hidden">
      <div
        className="h-full bg-[#292929] rounded-full transition-all duration-300"
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}
