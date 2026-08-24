export default function AuthLayout({
    children,
    panelTitle = "Members get 15% off their first order",
    panelSubtitle = "Plus restock alerts on the shades you save.",
    fullHeight = false,
  }: {
    children: React.ReactNode;
    panelTitle?: string;
    panelSubtitle?: string;
    /** Storefront reserves 60px (mobile) / 72px for its sticky header; standalone auth pages (e.g. admin) don't need the offset. */
    fullHeight?: boolean;
  }) {
    return (
      <div
        className={`grid place-items-center px-4 py-8 sm:px-10 sm:py-14 ${fullHeight ? "min-h-screen" : "min-h-[calc(100vh-60px)] md:min-h-[calc(100vh-72px)]"
          }`}
        style={{ background: "linear-gradient(180deg,#FBE3E8,#FDF3F4)" }}
      >
        <div className="grid w-full max-w-[920px] grid-cols-1 overflow-hidden rounded-2xl bg-white shadow-[0_20px_50px_rgba(46,27,35,0.12)] sm:rounded-3xl lg:grid-cols-2">
          <div className="p-6 sm:p-11">{children}</div>
          <div
            className="hidden flex-col justify-center p-11 lg:flex"
            style={{ background: "linear-gradient(160deg,#F8D9E0,#FBE9EC)" }}
          >
            <div
              className="mb-6.5 aspect-square rounded-2xl bg-cover bg-center"
              style={{
                backgroundImage: "url('/authPage.jpg')"
              }}
            />
            <div className="text-xl font-extrabold leading-[1.35] text-[#1A1013]">{panelTitle}</div>
            <div className="mt-2.5 text-sm leading-[1.6] text-[#6F5A63]">{panelSubtitle}</div>
          </div>
        </div>
      </div>
    );
  }
  