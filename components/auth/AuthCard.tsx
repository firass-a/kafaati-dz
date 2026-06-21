import Link from "next/link";
import Image from "next/image";

export default function AuthCard({
  title,
  subtitle,
  children,
  centered = false,
  compact = false,
  scrollable = false,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  centered?: boolean;
  compact?: boolean;
  scrollable?: boolean;
}) {
  if (compact) {
    return (
      <div className="h-dvh overflow-hidden bg-[#f4f6f5] flex items-center justify-center p-4">
        <div className="w-full max-w-sm">
          <div className="rounded-xl shadow-lg overflow-hidden border border-gray-200/80 bg-white">
            <div className="h-1 bg-[#047857]" />
            <div className="px-5 py-3 border-b border-gray-100 flex justify-center">
              <Link href="/" className="inline-flex items-center gap-2.5 group">
                <Image
                  src="/logo-icon.png"
                  alt="Kafaati DZ"
                  width={48}
                  height={48}
                  className="h-11 w-11 object-contain shrink-0"
                  priority
                />
                <span className="text-lg font-black text-gray-900 tracking-tight group-hover:text-[#047857] transition-colors">
                  KAFAATI<span className="text-[#047857]">.DZ</span>
                </span>
              </Link>
            </div>
            <div className="px-5 py-4">
              <h1 className="text-lg font-black text-gray-900 text-center">{title}</h1>
              {subtitle && <p className="text-gray-500 text-xs text-center mt-0.5 mb-3">{subtitle}</p>}
              {!subtitle && <div className="mb-3" />}
              {children}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (scrollable) {
    return (
      <div className="h-dvh overflow-hidden bg-[#f4f6f5] flex items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-lg h-full max-h-[calc(100dvh-2rem)] flex flex-col">
          <div className="rounded-xl shadow-lg border border-gray-200/80 bg-white flex flex-col h-full max-h-full overflow-hidden">
            <div className="h-1 bg-[#047857] shrink-0" />
            <div className="px-5 sm:px-6 py-3 border-b border-gray-100 shrink-0 flex justify-center">
              <Link href="/" className="inline-flex items-center gap-2.5 group">
                <Image
                  src="/logo-icon.png"
                  alt="Kafaati DZ"
                  width={48}
                  height={48}
                  className="h-11 w-11 object-contain shrink-0"
                  priority
                />
                <span className="text-lg font-black text-gray-900 tracking-tight group-hover:text-[#047857] transition-colors">
                  KAFAATI<span className="text-[#047857]">.DZ</span>
                </span>
              </Link>
            </div>
            <div className="px-5 sm:px-6 pt-4 pb-2 shrink-0">
              <h1 className="text-xl font-black text-gray-900">{title}</h1>
              {subtitle && <p className="text-gray-500 text-sm mt-0.5">{subtitle}</p>}
            </div>
            <div className="px-5 sm:px-6 pb-5 overflow-y-auto flex-1 min-h-0 overscroll-contain">
              {children}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f4f6f5] flex items-center justify-center px-6 py-10 sm:px-10">
      <div className="w-full max-w-3xl">
        <div className="rounded-xl shadow-[0_8px_40px_rgba(0,0,0,0.08)] overflow-hidden border border-gray-200/80 bg-white">
          <div className="h-1.5 bg-[#047857]" />

          <div className={`px-8 sm:px-12 py-8 sm:py-10 border-b border-gray-100 ${centered ? "text-center" : ""}`}>
            <Link
              href="/"
              className={`inline-flex items-center gap-5 sm:gap-6 group ${centered ? "flex-col sm:flex-row justify-center" : ""}`}
            >
              <Image
                src="/logo-icon.png"
                alt="Kafaati DZ"
                width={112}
                height={112}
                className="h-24 w-24 sm:h-28 sm:w-28 object-contain shrink-0"
                priority
              />
              <div className={centered ? "text-center sm:text-left" : "text-left"}>
                <span className="block text-2xl sm:text-3xl font-black text-gray-900 tracking-tight leading-none group-hover:text-[#047857] transition-colors">
                  KAFAATI<span className="text-[#047857]">.DZ</span>
                </span>
                <span className="block text-gray-500 text-sm sm:text-base mt-2 font-medium">
                  Formation &amp; développement des compétences
                </span>
              </div>
            </Link>
          </div>

          <div className={`px-8 sm:px-12 py-8 sm:py-10 ${centered ? "flex flex-col items-center" : ""}`}>
            <div className={centered ? "max-w-md w-full text-center" : "max-w-xl"}>
              <h1 className="text-2xl sm:text-3xl font-black text-gray-900 mb-1">{title}</h1>
              {subtitle && <p className="text-gray-500 text-base mb-8">{subtitle}</p>}
              {!subtitle && <div className="mb-8" />}
            </div>
            <div className={centered ? "w-full max-w-md" : "max-w-2xl"}>{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
