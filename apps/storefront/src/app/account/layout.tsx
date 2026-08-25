import Sidebar from "@/components/layout/Sidebar";
import AccountNav from "@/components/account/AccountNav";
import SignOutButton from "@/components/account/SignOutButton";
import Avatar from "@/components/common/Avatar";

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[70vh] bg-[#FDF9FA] px-6 pb-16 pt-5 sm:px-10 sm:pb-[84px] sm:pt-[34px]">
      <div className="mx-auto grid max-w-[1300px] grid-cols-1 items-start gap-[30px] lg:grid-cols-[264px_1fr]">
        {/* Below lg the sidebar card would push the actual page content a full
            screen down, so the same nav becomes a scrolling pill row instead. */}
        <div className="hidden lg:block">
          <Sidebar initials="JD" name="John Doe" subtitle="john@mail.com" footer={<SignOutButton />}>
            <AccountNav />
          </Sidebar>
        </div>

        <div className="lg:hidden">
          <div className="mb-4 flex items-center gap-3">
            <Avatar initials="JD" size="md" />
            <span>
              <span className="block text-[17px] font-extrabold text-[#1A1013]">John Doe</span>
              <span className="mt-0.5 block text-xs font-medium text-[#6B4F58]">john@mail.com</span>
            </span>
          </div>
          <div className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 sm:-mx-10 sm:px-10">
            <AccountNav variant="pills" />
          </div>
        </div>

        <div>{children}</div>

        <div className="border-t border-[#F2E4E7] pt-1 lg:hidden">
          <SignOutButton />
        </div>
      </div>
    </div>
  );
}
