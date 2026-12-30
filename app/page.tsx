export default function Home() {
  return (
    <main className="max-w-3xl mx-auto p-8">
      <h1 className="text-4xl font-bold text-slate-800 mb-4">SeniorCare Scheduler</h1>
      <p className="text-lg text-slate-600 mb-6">
        Families and small agencies waste hours coordinating caregivers for elderly parents. This is the simple, clean tool that fixes it.
      </p>
      <div className="bg-white p-6 rounded-lg shadow-sm border mb-6">
        <h2 className="text-xl font-semibold mb-2">Market reality</h2>
        <p>Aging population + constrained senior housing supply = massive demand for in-home care coordination. Most solutions are either enterprise-priced or non-existent for small players.</p>
      </div>
      <a href="/schedule" className="bg-slate-800 text-white px-6 py-3 rounded-lg inline-block">View Schedule Demo</a>
    </main>
  );
}
