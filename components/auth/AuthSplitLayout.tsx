import Image from "next/image";
import { BrandMark } from "@/components/brand/BrandMark";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { MEDIA } from "@/lib/media";

export function AuthSplitLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="app-canvas relative flex h-svh overflow-hidden">
      <div className="absolute top-4 right-4 z-20">
        <LanguageSwitcher />
      </div>
      <div className="relative hidden h-full w-1/2 shrink-0 flex-col justify-between overflow-hidden p-12 lg:flex">
        <Image
          src={MEDIA.authHero}
          alt=""
          fill
          priority
          sizes="50vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />

        <div className="relative z-[2] flex items-center gap-3">
          <BrandMark size="md" showGlow />
          <span className="text-lg font-bold text-white">SerenityPath</span>
        </div>
        <div className="relative z-[2] mt-auto mb-16 max-w-md">
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-white">
            Mental health care, reimagined
          </h1>
          <p className="mt-4 text-base leading-relaxed text-white/80">
            Therapy sessions, AI listening support, and crisis resources — unified in one secure
            platform.
          </p>
        </div>
        <p className="relative z-[2] text-xs text-white/60">
          © {new Date().getFullYear()} SerenityPath
        </p>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto">
        <div className="flex min-h-full items-center justify-center p-6 sm:p-10">
          {children}
        </div>
      </div>
    </div>
  );
}
