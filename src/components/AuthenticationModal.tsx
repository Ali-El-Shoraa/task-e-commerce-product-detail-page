import { useAuthModalStore } from "@/stores/useAuthModalStore";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";

export default function AuthenticationModal() {
  const { isOpen: showAuthModal, closeAuthModal } = useAuthModalStore();

  return (
    <Dialog open={showAuthModal} onOpenChange={closeAuthModal}>
      <DialogContent className="sm:max-w-[500px] w-[90vw]">
        <DialogHeader>
          <DialogTitle className="text-xl md:text-2xl font-semibold text-center">
            Sign in Required
          </DialogTitle>
          <DialogDescription className="text-center text-[#666666] pt-2 text-sm md:text-base">
            Please sign in or create an account to interact with reviews
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-4 pt-6">
          <Button
            className="w-full h-12 bg-[#141414] hover:bg-[#2a2a2a] text-white text-base md:text-lg"
            // onClick={() => {
            //   window.location.href = "/login";
            // }}
          >
            Sign In
          </Button>
          <Button
            variant="outline"
            className="w-full h-12 border-[#B8B8B8] text-base md:text-lg"
            // onClick={() => {
            //   window.location.href = "/register";
            // }}
          >
            Create Account
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
