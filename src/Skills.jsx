export default function Skills() {
  return (
    <section className="min-h-screen py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16 animate-on-load animate-fade-in-up">
          <span className="bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
            Technical Skills
          </span>
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-slate-900/60 backdrop-blur-md rounded-2xl p-8 border border-blue-500/20 hover-lift animate-on-load animate-scale-in delay-100">
            <h3 className="text-2xl font-semibold text-blue-400 mb-8 flex items-center gap-3">
              <i className="fas fa-code" />
              Programming Languages
            </h3>

            <div className="space-y-6">
              <div>
                <h4 className="text-gray-200 font-medium text-lg">JavaScript</h4>
                <p className="text-gray-400 text-sm">
                  Building interactive user interfaces and browser applications.
                </p>
              </div>
              <div className="border-t border-slate-700/50 pt-4">
                <h4 className="text-gray-200 font-medium text-lg">HTML &amp; CSS</h4>
                <p className="text-gray-400 text-sm">
                  Structuring content and styling responsive layouts using modern CSS features.
                </p>
              </div>
              <div className="border-t border-slate-700/50 pt-4">
                <h4 className="text-gray-200 font-medium text-lg">Python</h4>
                <p className="text-gray-400 text-sm">
                  Solving problems and prototyping solutions with readable, maintainable code.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-slate-900/60 backdrop-blur-md rounded-2xl p-8 border border-green-500/20 hover-lift animate-on-load animate-scale-in delay-200">
            <h3 className="text-2xl font-semibold text-green-400 mb-8 flex items-center gap-3">
              <i className="fas fa-tools" />
              Tools & Frameworks
            </h3>

            <div className="space-y-6">
              <div>
                <h4 className="text-blue-300 font-medium text-lg">React.js</h4>
                <p className="text-gray-400 text-sm">
                  Building reusable UI components and single-page applications.
                </p>
              </div>
              <div className="border-t border-slate-700/50 pt-4">
                <h4 className="text-blue-300 font-medium text-lg">Tailwind CSS</h4>
                <p className="text-gray-400 text-sm">
                  Utility-first styling for rapid and responsive UI development.
                </p>
              </div>
              <div className="border-t border-slate-700/50 pt-4">
                <h4 className="text-gray-200 font-medium text-lg">GitHub</h4>
                <p className="text-gray-400 text-sm">
                  Version control and collaboration with repositories and pull requests.
                </p>
              </div>
              <div className="border-t border-slate-700/50 pt-4">
                <h4 className="text-gray-200 font-medium text-lg">VS Code</h4>
                <p className="text-gray-400 text-sm">
                  Primary editor for writing, debugging, and managing projects.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
