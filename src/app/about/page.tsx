export default function About() {
  return (
    <div className="pt-32 pb-20 px-6 bg-neutral-950 min-h-screen">
      <div className="max-w-4xl mx-auto space-y-12">
        <h2 className="text-5xl font-bold bg-linear-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
          The Genetic Journey of Man
        </h2>

        <div className="grid md:grid-cols-3 gap-4">
          <img src="/n1.jpeg" className="rounded-2xl border border-white/10 grayscale hover:grayscale-0 transition duration-500" alt="Evolution stage 1" />
          <img src="/n2.jpeg" className="rounded-2xl border border-white/10 grayscale hover:grayscale-0 transition duration-500" alt="Evolution stage 2" />
          <img src="/n3.jpeg" className="rounded-2xl border border-white/10 grayscale hover:grayscale-0 transition duration-500" alt="Evolution stage 3" />
        </div>

        <article className="prose prose-invert max-w-none text-gray-300 leading-relaxed text-lg">
          <p className="border-l-4 border-blue-500 pl-6 italic mb-8">
            "Genetic evolution is not just a history of survival; it is a code that has been 
            written across billions of years of struggle and adaptation."
          </p>
          <h3 className="text-2xl font-bold text-white mb-4">Explanatory Note: The Human Code</h3>
          <p>
            Human genetic evolution represents the process of change and development in the DNA 
            sequences of the human genome over time. It began roughly 6 to 7 million years ago 
            when the lineage leading to Homo sapiens diverged from the ancestors of chimpanzees.
          </p>
          <p className="mt-4">
            Through <strong>Natural Selection</strong>, our ancestors developed bipedalism, increased 
            brain volume, and complex linguistic capabilities. Today, we stand at the threshold 
            of <strong>Directed Evolution</strong>, where tools like CRISPR allow us to potentially 
            edit the very code that defined us for millennia.
          </p>
        </article>
      </div>
    </div>
  );
}