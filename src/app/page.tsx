// app/page.tsx

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-amber-50 p-8">
      {/* Heading */}
      <h1 className="text-5xl font-bold text-amber-900 mb-4">
        Freshly Brewed Coffee
      </h1>

      {/* Subtext */}
      <p className="text-lg text-amber-700 mb-6 text-center max-w-xl">
        Start your day with the rich aroma and smooth taste of our hand-crafted coffee.  
        Made with love, served with passion.
      </p>

      {/* Picture */}
      <img
        src="/coffee.jpg"
        alt="Coffee Cup"
        className="max-w-2xl w-full rounded-2xl shadow-lg"
      />
    </main>
  );
}
