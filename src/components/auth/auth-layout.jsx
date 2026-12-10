
import {
  ClipboardCheck,
  LockKeyhole,
  ShieldCheck,
  UserRound,
} from "lucide-react";

import AccessibilityBar from "@/components/layout/accessibility-bar";
import Navbar from "@/components/layout/navbar";

function LoginIllustration() {
  return (
    <div className="relative mx-auto flex h-52 w-full max-w-sm items-center justify-center">
      <div className="absolute size-48 rounded-full bg-secondary" />

      <div className="relative flex h-36 w-52 items-center justify-center rounded-2xl border border-border bg-card shadow-md">
        <div className="absolute -top-4 flex size-9 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
          <ShieldCheck className="size-6" />
        </div>

        <div className="flex flex-col items-center gap-2">
          <LockKeyhole className="size-16 text-secondary-foreground" />
          <span className="text-xs font-semibold text-muted-foreground">
            Secure Access
          </span>
        </div>
      </div>

      <div className="absolute bottom-3 left-6 flex size-14 items-center justify-center rounded-xl border border-border bg-card text-secondary-foreground shadow-sm">
        <ShieldCheck className="size-8" />
      </div>
    </div>
  );
}

function RegistrationIllustration() {
  return (
    <div className="relative mx-auto flex h-52 w-full max-w-sm items-center justify-center">
      <div className="absolute size-48 rounded-full bg-secondary" />

      <div className="relative flex h-40 w-32 flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card shadow-md">
        <div className="absolute -top-4 flex size-9 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
          <ClipboardCheck className="size-6" />
        </div>

        <ClipboardCheck className="size-16 text-secondary-foreground" />

        <div className="flex w-20 flex-col gap-1.5">
          <div className="h-1.5 rounded-full bg-secondary" />
          <div className="h-1.5 w-4/5 rounded-full bg-secondary" />
          <div className="h-1.5 w-3/5 rounded-full bg-secondary" />
        </div>
      </div>

      <div className="absolute bottom-3 left-6 flex size-14 items-center justify-center rounded-full border border-border bg-card text-secondary-foreground shadow-sm">
        <UserRound className="size-8" />
      </div>
    </div>
  );
}

export default function AuthLayout({ children, type = "login" }) {
  const isLogin = type === "login";

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Shared website header */}
      <AccessibilityBar />
      <Navbar />

      {/* Authentication content */}
      <section
        id="main-content"
        className="mx-auto grid min-h-[calc(100vh-110px)] max-w-7xl items-center gap-8 px-5 py-10 lg:grid-cols-2 lg:gap-14"
      >
        {/* Illustration and introduction */}
        <div className="flex flex-col items-center justify-center text-center">
          {isLogin ? <LoginIllustration /> : <RegistrationIllustration />}

          <div className="mt-5 max-w-md">
            <h2 className="text-3xl font-extrabold tracking-tight">
              {isLogin ? (
                <>
                  Welcome Back to
                  <span className="block text-secondary-foreground">
                    SAHYOG
                  </span>
                </>
              ) : (
                <>
                  Create Your
                  <span className="block text-secondary-foreground">
                    SAHYOG Account
                  </span>
                </>
              )}
            </h2>

            <p className="mx-auto mt-4 max-w-sm text-sm leading-6 text-muted-foreground">
              {isLogin
                ? "Access your account to book services, manage requests and more."
                : "Register to book services from verified cooperative workers."}
            </p>
          </div>
        </div>

        {/* Form card */}
        <div className="mx-auto w-full max-w-lg">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
            {children}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        id="footer"
        className="border-t border-border bg-card px-5 py-5 text-center text-xs text-muted-foreground"
      >
        © 2026 SAHYOG. Cooperative Gig Services Platform.
      </footer>
    </main>
  );
}
