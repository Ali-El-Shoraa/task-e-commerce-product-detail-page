import { footerLinks } from "@/constant/data";
import { Link } from "react-router-dom";

export default function FooterLinks() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
      {/* Company Links */}
      <div className="space-y-4">
        <h3 className="text-[#121212] text-sm font-semibold uppercase tracking-wide">
          Company
        </h3>
        <div className="space-y-3">
          {footerLinks?.company?.map((link, index) => (
            <Link
              key={index}
              to={link?.href ?? "#"}
              className="block text-[#141414] text-sm hover:text-[#121212] transition-colors duration-200"
            >
              {link?.name}
            </Link>
          ))}
        </div>
      </div>

      {/* Services Links */}
      <div className="space-y-4">
        <h3 className="text-[#121212] text-sm font-semibold uppercase tracking-wide">
          Services
        </h3>
        <div className="space-y-3">
          {footerLinks?.services?.map((link, index: number) => (
            <Link
              key={index}
              to={link?.href ?? "#"}
              className="block text-[#141414] text-sm hover:text-[#121212] transition-colors duration-200"
            >
              {link?.name}
            </Link>
          ))}
        </div>
      </div>

      {/* Support Links */}
      <div className="space-y-4">
        <h3 className="text-[#121212] text-sm font-semibold uppercase tracking-wide">
          Support
        </h3>
        <div className="space-y-3">
          {footerLinks.support.map((link, index) => (
            <Link
              key={index}
              to={link?.href ?? "#"}
              className="block text-[#141414] text-sm hover:text-[#121212] transition-colors duration-200"
            >
              {link?.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
