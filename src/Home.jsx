export default function Home() {
  return (
    <section className="min-h-[90vh] flex items-center py-20 px-4">
      <div className="max-w-6xl mx-auto w-full">
        <div className="bg-slate-900/60 backdrop-blur-md rounded-3xl shadow-2xl p-8 md:p-16 border border-white/10 hover-lift animate-on-load animate-scale-in">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <img src="/ituralde.png" width="224" height="224" alt="Ana Ituralde" />

            <div className="flex-1 text-center md:text-left">
              <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6 animate-on-load animate-slide-in-right delay-100">
                Hello, I'm{' '}
                <span className="bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
                  Ana Ituralde
                </span>
              </h1>
              <p className="text-lg text-gray-300 leading-relaxed mb-10 animate-on-load animate-fade-in-up delay-300">
                I'm a passionate <span className="text-blue-400 font-semibold">IT Student</span> in my 3rd year at OMSC Mamburao Campus.
                I love exploring technology and creating meaningful applications.
              </p>

              <div className="grid md:grid-cols-2 gap-6 text-left">
                <div className="bg-blue-900/30 rounded-2xl p-6 border border-blue-500/20 hover-lift animate-on-load animate-fade-in-up delay-400">
                  <h3 className="text-xl font-bold text-blue-400 mb-2">🏆 Accomplishment</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Reaching my 3rd year in IT is my proudest moment. Despite the challenges, I continue to work hard for a bright future.
                  </p>
                </div>

                <div className="bg-green-900/30 rounded-2xl p-6 border border-green-500/20 hover-lift animate-on-load animate-fade-in-up delay-500">
                  <h3 className="text-xl font-bold text-green-400 mb-2">💡 Interests & Goals</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    I am focused on building educational games and web experiences. I want to make learning fun and interactive for everyone.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
