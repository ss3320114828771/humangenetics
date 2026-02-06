"use client";
export default function Contact() {
  return (
    <div className="pt-32 pb-20 px-6 poly-bg min-h-screen">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
        <div className="bg-neutral-900/50 p-10 rounded-[40px] border border-white/10 backdrop-blur-xl">
          <h2 className="text-3xl font-bold mb-6">Suggestions Box</h2>
          <form className="space-y-4">
            <input type="text" placeholder="Full Name" className="w-full bg-black/50 p-4 rounded-xl border border-white/10 outline-none focus:border-blue-500" />
            <textarea placeholder="Your Genetic Theory..." rows={5} className="w-full bg-black/50 p-4 rounded-xl border border-white/10 outline-none focus:border-purple-500"></textarea>
            <button className="w-full py-4 bg-linear-to-r from-blue-600 to-purple-600 rounded-xl font-bold uppercase tracking-widest hover:scale-[1.02] transition">Submit Suggestion</button>
          </form>
        </div>

        <div className="space-y-8">
          <h2 className="text-3xl font-bold">Partner Customers</h2>
          <div className="bg-neutral-900 border border-white/10 rounded-3xl overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-white/5 text-xs uppercase text-gray-500">
                <tr><th className="p-4">Entity</th><th className="p-4">Sector</th></tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                <tr><td className="p-4 font-bold">BioGen Labs</td><td className="p-4">CRISPR Tech</td></tr>
                <tr><td className="p-4 font-bold">Ancestry Core</td><td className="p-4">Genealogy</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}