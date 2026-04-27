import Link from "next/link";
import StorageStatus from "@/components/StorageStatus";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-zinc-900"><StorageStatus />
      <header className="border-b border-zinc-200">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="text-xl font-bold tracking-tight">EstateGuard</div>
          <nav className="flex gap-6 text-sm font-medium text-zinc-600">
            <a href="#features" className="hover:text-zinc-900">Features</a>
            <a href="#how" className="hover:text-zinc-900">How it works</a>
            <a href="#" className="hover:text-zinc-900">Sign in</a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6">
        <section className="py-24 text-center">
          <h1 className="mx-auto max-w-3xl text-5xl font-bold leading-tight tracking-tight sm:text-6xl">
            Buy a home without the legal landmines.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-600">
            Upload your property agreement and let AI flag risky clauses in plain English — before you sign anything you'll regret.
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <a href="/analyze" className="rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white hover:bg-zinc-700">
              Analyze my agreement
            </a>
            <Link href="/listings" className="rounded-full border border-zinc-300 px-6 py-3 text-sm font-medium hover:bg-zinc-50">
              Browse properties
            </Link>
          </div>
        </section>

        <section id="features" className="grid gap-6 py-16 sm:grid-cols-3">
          <FeatureCard
            title="AI Clause Analyzer"
            body="Upload a PDF agreement. Claude highlights risky clauses and explains them in plain English."
            tag="MVP"
          />
          <FeatureCard
            title="Property Listings"
            body="Search homes by city, price, and size. View photos and key details on every listing."
            tag="MVP"
          />
          <FeatureCard
            title="Buyer / Agent / Admin Login"
            body="Secure sign-up so each user type sees the right pages and data."
            tag="MVP"
          />
          <FeatureCard title="EMI Calculator" body="See your monthly mortgage payment in seconds." tag="Soon" />
          <FeatureCard title="Agent Messaging" body="Chat with the listing agent without leaving the app." tag="Soon" />
          <FeatureCard title="Neighborhood Score" body="Quick rating for schools, safety, and amenities nearby." tag="Soon" />
        </section>

        <section id="how" className="py-16">
          <h2 className="text-3xl font-bold">How it works</h2>
          <ol className="mt-8 space-y-4 text-zinc-700">
            <li><span className="font-semibold">1.</span> Upload your property agreement PDF.</li>
            <li><span className="font-semibold">2.</span> Claude reads every clause and flags the risky ones.</li>
            <li><span className="font-semibold">3.</span> You get a plain-English summary of what you're agreeing to.</li>
          </ol>
        </section>
      </main>

      <footer className="border-t border-zinc-200 py-8 text-center text-sm text-zinc-500">
        EstateGuard — buy with confidence.
      </footer>
    </div>
  );
}

function FeatureCard({ title, body, tag }: { title: string; body: string; tag: "MVP" | "Soon" }) {
  return (
    <div className="rounded-2xl border border-zinc-200 p-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">{title}</h3>
        <span
          className={`rounded-full px-2 py-0.5 text-xs font-medium ${
            tag === "MVP" ? "bg-emerald-100 text-emerald-700" : "bg-zinc-100 text-zinc-600"
          }`}
        >
          {tag}
        </span>
      </div>
      <p className="mt-2 text-sm text-zinc-600">{body}</p>
    </div>
  );
}
