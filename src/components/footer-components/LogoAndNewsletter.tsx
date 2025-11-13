import { Send } from "lucide-react";
import { Button } from "../ui/button";
import { socialIcons } from "@/constant/data";

export default function LogoAndNewsletter() {
  return (
    <div className="space-y-4">
      {/* Logo */}
      <div className="">
        <img
          src="/image/logo.png"
          alt="Logo"
          className="w-32 lg:w-[170px] h-6 lg:h-8 object-contain"
          width={170}
          height={32.03}
          loading="lazy"
        />
      </div>

      {/* Newsletter Subscription */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <p className="text-[#787A7C] text-sm lg:text-base font-medium leading-relaxed flex-1">
            Get latest offers to your inbox
          </p>

          <Button
            className="w-12 h-9 bg-[#141414] hover:bg-[#141414]/90 rounded-lg flex items-center justify-center"
            size="sm"
          >
            <Send className="w-4 h-4 text-white transform -rotate-45" />
          </Button>
        </div>

        <div className="w-full h-px bg-[#141414] opacity-20" />
      </div>

      {/* Social Icons */}
      <div className="flex items-center gap-4 lg:gap-6">
        {socialIcons?.map((social, index: number) => {
          const IconComponent = social.icon;
          return (
            <a
              key={index}
              href={social.href}
              className={`w-8 h-8 lg:w-9 lg:h-9 ${social.bgColor} rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 hover:shadow-md`}
            >
              <IconComponent
                className={`w-4 h-4 lg:w-[18px] lg:h-[18px] ${social.iconColor}`}
              />
            </a>
          );
        })}
      </div>
    </div>
  );
}
