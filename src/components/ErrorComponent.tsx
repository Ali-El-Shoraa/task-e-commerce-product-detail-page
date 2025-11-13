import { Button } from "@/components/ui/button";
import type { ErrorPageProps } from "@/types/type";
import { RefreshCw, Home, AlertTriangle, Mail } from "lucide-react";
import { Link } from "react-router-dom";

export default function ErrorPage({ error, resetError }: ErrorPageProps) {
  const handleRetry = () => {
    if (resetError) {
      resetError();
    } else {
      window.location.reload();
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-[#F2F2F2]">
        <div className="max-w-[1200px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#141414] rounded-lg"></div>
              <span className="text-xl font-semibold text-[#141414] font-['Clash_Grotesk']">
                Brand
              </span>
            </Link>

            <Button variant="outline" asChild>
              <Link to="/" className="flex items-center gap-2">
                <Home size={16} />
                Home
              </Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-[1200px] mx-auto px-6 py-16">
        <div className="text-center space-y-8">
          {/* Error Illustration */}
          <div className="relative w-64 h-64 mx-auto">
            <div className="absolute inset-0 bg-[#FEF2F2] rounded-full"></div>
            <div className="absolute inset-8 bg-[#FEE2E2] rounded-full"></div>
            <div className="absolute inset-16 bg-[#FECACA] rounded-full flex items-center justify-center">
              <AlertTriangle size={48} className="text-[#DC2626]" />
            </div>
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-[#DC2626] rounded-full flex items-center justify-center animate-pulse">
              <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                <div className="w-3 h-3 bg-[#DC2626] rounded-full"></div>
              </div>
            </div>
          </div>

          {/* Error Content */}
          <div className="space-y-4">
            <h1 className="text-4xl font-bold text-[#141414] font-['Clash_Grotesk']">
              Something Went Wrong
            </h1>
            <p className="text-xl text-[#666666] max-w-2xl mx-auto font-['Clash_Grotesk']">
              We encountered an unexpected error. Don't worry, our team has been
              notified and we're working to fix it as soon as possible.
            </p>

            {/* Error Details (for development) */}
            {error && (
              <div className="max-w-2xl mx-auto p-4 bg-[#F8F8F8] rounded-lg text-left">
                <p className="text-sm font-mono text-[#DC2626] break-words">
                  {error.message}
                </p>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center gap-4 pt-8">
            <Button
              className="bg-[#141414] hover:bg-[#2a2a2a] text-white font-['Clash_Grotesk']"
              onClick={handleRetry}
            >
              <RefreshCw size={16} className="mr-2" />
              Try Again
            </Button>

            <Button
              variant="outline"
              className="border-[#B8B8B8] text-[#333333] font-['Clash_Grotesk']"
              asChild
            >
              <Link to="/">
                <Home size={16} className="mr-2" />
                Go to Homepage
              </Link>
            </Button>

            <Button
              variant="outline"
              className="border-[#DC2626] text-[#DC2626] hover:bg-[#FEF2F2] font-['Clash_Grotesk']"
              asChild
            >
              <a href="mailto:support@brand.com">
                <Mail size={16} className="mr-2" />
                Report Issue
              </a>
            </Button>
          </div>

          {/* Technical Info */}
          <div className="pt-8 border-t border-[#F2F2F2]">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-[#8F8F8F] font-['Clash_Grotesk']">
              <div className="space-y-2">
                <h4 className="font-semibold text-[#292929]">What happened?</h4>
                <p>A technical error occurred while processing your request.</p>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-[#292929]">What can I do?</h4>
                <p>
                  Try refreshing the page or come back later. If the problem
                  persists, contact support.
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-[#292929]">
                  Need immediate help?
                </h4>
                <p>
                  Contact our support team at{" "}
                  <a
                    href="mailto:support@brand.com"
                    className="text-[#141414] underline"
                  >
                    support@brand.com
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Status Indicators */}
          <div className="flex justify-center gap-8 pt-8">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-[#666666]">
                Website Status: Operational
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-sm text-[#666666]">Support: Available</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
