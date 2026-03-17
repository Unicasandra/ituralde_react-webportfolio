export default function Reflection() {
  return (
    <section className="min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto w-full">
        <h2 className="text-4xl font-bold text-center mb-12 animate-on-load animate-fade-in-up">
          <span className="inline-block mr-2 text-blue-400">
            <i className="fas fa-pen-nib" />
          </span>
          <span className="bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
            Reflection
          </span>
        </h2>

        <div className="space-y-6">
          <Card
            title="1. What are the concepts you’ve learned in our discussion in Full-stack Development and React.js Framework?"
            color="blue"
          >
            <p>
              I learned that full-stack development means creating both the front-end and the back-end of a system. The front-end is what users see on the screen, while the back-end handles the data and system process. I also learned that React.js is 
              used to create user interfaces using components. Components help organize the design and make the code easier to manage.
            </p>
          </Card>

          <Card
            title="2. What are the concepts that you still want to learn further?"
            color="green"
          >
            <p>
              I still want to learn more about how the front-end connects to the back-end in a system. I also want to understand more about React features like hooks and routing because they help make the system more interactive. Lastly, I want to learn how to publish or deploy a system online so other people can use it. 
              These things will help me become better in building web applications.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}

function Card({ title, highlight, color, children }) {
  const borderColor = color === 'green' ? 'border-green-500/20' : 'border-blue-500/20';
  const titleColor = color === 'green' ? 'text-green-400' : 'text-blue-400';

  return (
    <div
      className={`reflection-card bg-slate-800/60 backdrop-blur-sm rounded-xl p-8 shadow-2xl ${borderColor} animate-on-load animate-fade-in-up hover-lift`}
    >
      <h3 className={`text-xl font-bold ${titleColor} mb-3 text-left`}>{title}</h3>
      <p className="text-gray-300 leading-relaxed text-left">{highlight}</p>
      <div className="mt-4 space-y-2 text-gray-300 text-left">{children}</div>
    </div>
  );
}
