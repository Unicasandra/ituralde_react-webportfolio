export default function Projects() {
  return (
    <section className="min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto w-full">
        <h2 className="text-4xl font-bold text-center mb-12 animate-on-load animate-fade-in-up">
          <span className="inline-block mr-2 text-green-400">
            <i className="fas fa-rocket" />
          </span>
          <span className="bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
            Projects
          </span>
        </h2>

        <div className="bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-sm rounded-xl shadow-2xl overflow-hidden border border-blue-500/20 hover-lift animate-on-load animate-scale-in delay-100">
          <div className="h-64 bg-gradient-to-br from-green-500 to-blue-600 flex items-center justify-center text-white">
            <img
              src="/ituraldeana.png"
              alt="Food Piggery Business"
              className="h-full object-contain p-4"
            />
          </div>

          <div className="p-8">
            <h3 className="text-3xl font-bold text-green-400 mb-6">Food Piggery Business</h3>

            <div className="space-y-6">
              <div className="text-left">
                <h4 className="text-lg font-semibold text-blue-300 mb-2">What is it?</h4>
                <p className="text-gray-300 leading-relaxed">
                  I built a simple website to help a piggery business sell pig food online. Instead of
                  customers calling or visiting, they can just look at the available products on the
                  website. The owner can easily see who wants to buy so they can deliver the orders
                  directly to the customers.
                </p>
              </div>

              <div className="text-left">
                <h4 className="text-lg font-semibold text-blue-300 mb-2">What I Did</h4>
                <p className="text-gray-300 leading-relaxed">
                  <span className="font-semibold text-green-400">Solo Developer</span> – Since this
                  was my own project, I did everything. I planned how the website looks, wrote the code
                  for the pages, and made sure it was easy for customers to use.
                </p>
              </div>

              <div className="text-left">
                <h4 className="text-lg font-semibold text-blue-300 mb-3">Tools &amp; Tech I Used</h4>
                <div className="flex flex-wrap gap-3">
                  <span className="bg-slate-700/50 border border-slate-500/30 px-4 py-1 rounded-full text-gray-300 text-sm">
                    HTML &amp; CSS
                  </span>
                  <span className="bg-slate-700/50 border border-slate-500/30 px-4 py-1 rounded-full text-gray-300 text-sm">
                    JavaScript
                  </span>
                  <span className="bg-blue-600/20 border border-blue-500/30 px-4 py-1 rounded-full text-blue-300 text-sm">
                    VS Code
                  </span>
                  <span className="bg-green-600/20 border border-green-500/30 px-4 py-1 rounded-full text-green-300 text-sm">
                    GitHub Repository
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
