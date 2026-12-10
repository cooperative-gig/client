
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  CalendarDays,
  ShieldCheck,
  Users,
  CheckCircle2,
  Brush,
  Zap,
  Wrench,
  PaintRoller,
  Sprout,
  Handshake,
  Headset,
} from "lucide-react";

const services = [
  { name: "Cleaning", description: "Home & Office", icon: Brush },
  { name: "Electrical", description: "Installation & Repair", icon: Zap },
  { name: "Plumbing", description: "Leakage & Repair", icon: Wrench },
  { name: "Painting", description: "Home & Wall", icon: PaintRoller },
  { name: "Gardening", description: "Lawn & Plant Care", icon: Sprout },
];

const steps = [
  {
    number: "1.",
    title: "Book a Service",
    description: "Choose the service you need",
    icon: CalendarDays,
  },
  {
    number: "2.",
    title: "Get Matched",
    description: "A verified cooperative worker is assigned",
    icon: Users,
  },
  {
    number: "3.",
    title: "Work Completed",
    description: "Share your feedback",
    icon: CheckCircle2,
  },
];

const benefits = [
  {
    icon: ShieldCheck,
    title: "Verified Workers",
    description:
      "Connect with workers registered and verified through local cooperatives.",
  },
  {
    icon: Handshake,
    title: "Supporting Cooperatives",
    description:
      "Empowering local cooperatives and creating opportunities for workers.",
  },
  {
    icon: Headset,
    title: "Reliable Support",
    description:
      "Get assistance throughout your service booking journey.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">

      {/* Accessibility bar */}
      <div className="bg-[#0D1821] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-2 text-xs">
          <div className="flex items-center gap-4">
            <a href="#main-content" className="hover:underline">
              ♿ Skip to Main Content
            </a>
            <span className="text-white/30">|</span>
            <span className="hidden sm:inline">Screen Reader Access</span>
          </div>

          <div className="flex items-center gap-4">
            <button aria-label="Decrease text size">A-</button>
            <button aria-label="Default text size">A</button>
            <button aria-label="Increase text size">A+</button>
            <span className="text-white/30">|</span>
            <button>◎ English⌄</button>
            <a href="#footer">Help</a>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-[#D8E3EF] bg-white">
        <div className="mx-auto flex h-[78px] max-w-7xl items-center justify-between gap-5 px-5">

          <Link href="/" className="flex shrink-0 items-center gap-3">
            <div className="flex size-12 items-center justify-center rounded-full bg-[#E5EFFA] text-[#344966]">
              <Users className="size-8" strokeWidth={2.5} />
            </div>

            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-[#344966]">
                SAHYOG
              </h1>
              <p className="text-[10px] font-semibold tracking-wide text-[#344966]">
                COOPERATIVE GIG SERVICES PLATFORM
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            <Link href="/" className="border-b-[3px] border-primary py-3 text-sm font-bold text-primary">
              Home
            </Link>
            <Link href="#services" className="text-sm font-semibold hover:text-primary">
              Services⌄
            </Link>
            <Link href="#cooperatives" className="text-sm font-semibold hover:text-primary">
              Cooperatives⌄
            </Link>
            <Link href="#workers" className="text-sm font-semibold hover:text-primary">
              Workers⌄
            </Link>
            <Link href="#about" className="text-sm font-semibold hover:text-primary">
              About
            </Link>
          </nav>

          <div className="hidden items-center gap-3 sm:flex">
            <Link
              href="/login"
              className="flex items-center gap-2 rounded-xl border border-[#344966] px-5 py-2.5 text-sm font-semibold text-[#344966] transition hover:bg-[#EAF2FA]"
            >
              <Users className="size-4" />
              Login
            </Link>

            <Link
              href="/register"
              className="flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#A91F25]"
            >
              <ArrowUpRight className="size-4" />
              Register
            </Link>
          </div>

          <button className="rounded-lg p-2 hover:bg-[#EAF2FA] lg:hidden" aria-label="Open menu">
            <Menu className="size-6" />
          </button>
        </div>
      </header>

      {/* Hero */}
      <section
        id="main-content"
        className="overflow-hidden bg-[#F0F5FD]"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-5 px-5 pt-12 lg:min-h-[440px] lg:grid-cols-[0.85fr_1.15fr] lg:pt-8">

          {/* Hero content */}
          <div className="relative z-10 py-5 lg:py-12">
            {/* <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D8E3EF] bg-white px-4 py-2 text-xs font-semibold text-[#344966]">
              <span className="size-2 rounded-full bg-emerald-500" />
              A platform powered by cooperatives
            </div> */}

            <h2 className="max-w-xl text-4xl font-extrabold leading-[1.12] tracking-tight text-[#0D1821] sm:text-5xl xl:text-[54px]">
              Reliable Household & Community Services{" "}
              <span className="text-[#C1292E]">
                through Cooperatives
              </span>
            </h2>

            <div className="mt-6 h-1.5 w-16 rounded-full bg-[#C1292E]" />

            <p className="mt-5 max-w-lg text-base leading-7 text-[#263D58] sm:text-lg">
              Book trusted, verified services from local cooperative workers
              in your area.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C1292E] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#A91F25]"
              >
                <CalendarDays className="size-5" />
                Book a Service
              </Link>

              <Link
                href="#services"
                className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#344966] bg-white px-6 py-3.5 text-sm font-bold text-[#344966] transition hover:bg-[#EAF2FA]"
              >
                Explore Services
              </Link>
            </div>

            <div className="mt-7 flex flex-wrap gap-5 text-sm font-medium text-[#344966]">
              <span className="flex items-center gap-2">
                <ShieldCheck className="size-4" />
                Verified workers
              </span>
              <span className="flex items-center gap-2">
                <Handshake className="size-4" />
                Local cooperatives
              </span>
            </div>
          </div>

          {/* Generated hero illustration */}
          <div className="relative flex min-h-[300px] items-end justify-center lg:min-h-[440px]">
            <Image
              src="/images/sahyog-workers.png"
              alt="Cooperative household service workers with homes, trees and clouds"
              width={1774}
              height={887}
              priority
              className="relative z-10 h-auto w-full object-contain object-bottom"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-background px-5 py-14">
        <div className="mx-auto max-w-7xl">

          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="mb-3 h-1 w-12 rounded-full bg-primary" />
              <h2 className="text-3xl font-extrabold tracking-tight">
                Our Services
              </h2>
              <p className="mt-2 text-muted-foreground">
                Find the right help for your home and community.
              </p>
            </div>

            <Link
              href="/services"
              className="flex items-center gap-2 text-sm font-bold text-primary hover:underline"
            >
              View All Services <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <Link
                  href="/services"
                  key={service.name}
                  className="group flex items-center gap-4 rounded-2xl border border-[#D8E3EF] bg-white p-4 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex size-[68px] shrink-0 items-center justify-center rounded-2xl bg-[#B4CDED]/65 text-[#344966] transition group-hover:bg-[#B4CDED]">
                    <Icon className="size-9" strokeWidth={2.2} />
                  </div>

                  <div>
                    <h3 className="font-bold text-[#0D1821]">
                      {service.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#526477]">
                      {service.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="px-5 pb-14">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#D8E3EF] bg-[#D7E7F8] p-7 md:p-9">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_2fr] lg:items-center">

            <div className="border-b border-[#344966]/30 pb-6 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8">
              <h2 className="text-3xl font-extrabold tracking-tight text-[#0D1821]">
                How It Works
              </h2>
              <p className="mt-3 text-sm text-[#344966]">
                Get your work done in three simple steps.
              </p>
            </div>

            <div className="grid gap-7 md:grid-cols-3">
              {steps.map((step) => {
                const Icon = step.icon;

                return (
                  <div key={step.number} className="flex items-start gap-4">
                    <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-white text-[#344966] shadow-sm">
                      <Icon className="size-7" />
                    </div>

                    <div>
                      <h3 className="font-extrabold text-[#0D1821]">
                        {step.number} {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-[#344966]">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="about" className="px-5 py-14">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-10 max-w-2xl text-center">
            <span className="rounded-full bg-[#D7E7F8] px-4 py-2 text-xs font-bold text-[#344966]">
              WHY SAHYOG?
            </span>

            <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">
              More than a service platform.
            </h2>

            <p className="mt-4 text-muted-foreground">
              Bringing households and cooperative workers together while
              strengthening local communities.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <div
                  key={benefit.title}
                  className="rounded-2xl border border-[#D8E3EF] bg-white p-7 shadow-sm"
                >
                  <div className="mb-5 flex size-14 items-center justify-center rounded-2xl bg-[#B4CDED]/65 text-[#344966]">
                    <Icon className="size-7" />
                  </div>

                  <h3 className="text-lg font-bold">
                    {benefit.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="px-5 pb-16">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 rounded-3xl bg-[#344966] px-8 py-12 text-center text-white md:flex-row md:px-14 md:text-left">
          <div>
            <h2 className="text-3xl font-extrabold">
              Need a helping hand?
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-white/80">
              Discover reliable household and community services through
              your local cooperative.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-xl bg-[#C1292E] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#A91F25]"
          >
            Explore Services <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer id="footer" className="bg-[#0D1821] px-5 py-12 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-4">

          <div>
            <h2 className="text-2xl font-extrabold">SAHYOG</h2>
            <p className="mt-3 max-w-xs text-sm leading-6 text-white/65">
              A digital platform for household and community services
              through cooperatives.
            </p>
          </div>

          <div>
            <h3 className="font-bold">Platform</h3>
            <div className="mt-4 flex flex-col gap-3 text-sm text-white/65">
              <Link href="#services" className="hover:text-white">Services</Link>
              <Link href="#cooperatives" className="hover:text-white">Cooperatives</Link>
              <Link href="#workers" className="hover:text-white">Workers</Link>
            </div>
          </div>

          <div>
            <h3 className="font-bold">Quick Links</h3>
            <div className="mt-4 flex flex-col gap-3 text-sm text-white/65">
              <Link href="/login" className="hover:text-white">Login</Link>
              <Link href="/register" className="hover:text-white">Register</Link>
              <Link href="#about" className="hover:text-white">About Us</Link>
            </div>
          </div>

          <div>
            <h3 className="font-bold">Get in Touch</h3>
            <p className="mt-4 text-sm leading-6 text-white/65">
              Contact your cooperative administrator for assistance.
            </p>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-7xl border-t border-white/15 pt-6 text-center text-xs text-white/50">
          © 2026 SAHYOG. Cooperative Gig Services Platform.
        </div>
      </footer>
    </main>
  );
}
