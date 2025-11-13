import FooterBottomSection from "./FooterBottomSection";
import FooterLinks from "./FooterLinks";
import LogoAndNewsletter from "./LogoAndNewsletter";

export default function Footer() {
  return (
    <footer className="w-full bg-[#F2F2F2]">
      {/* Main Footer Content */}
      <div className="max-w-(--my-width) mx-auto max-sm:px-4 py-6">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 lg:gap-20">
          {/* Left Section - Logo & Newsletter */}
          <div className="flex-1 max-w-[310px] space-y-10">
            <LogoAndNewsletter />
          </div>

          {/* Right Section - Footer Links */}
          <div className="flex-1 max-w-[565px]">
            <FooterLinks />
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <FooterBottomSection />
    </footer>
  );
}
