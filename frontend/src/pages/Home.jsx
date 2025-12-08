import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />

      <div className="bg-gray-50 text-gray-800">

        {/* landing section  */}
        <section className="pt-24 pb-20 text-center bg-gradient-to-b from-blue-600 to-blue-800 text-white">
          <h1 className="text-5xl font-bold mb-4">
            Smart Query Management System
          </h1>

          <p className="text-xl max-w-2xl mx-auto opacity-90">
            AI-powered chatbot that solves user queries instantly using RAG and
            assigns unresolved issues to the Admin & Employees.
          </p>

          {/*  login button */}
          <div className="mt-8 flex justify-center gap-4">
            <a
              href="/login"
              className="px-6 py-3 bg-white text-blue-700 rounded-lg font-semibold shadow hover:bg-gray-100"
            >
              Get Started
            </a>

            <a
              href="#features"
              className="px-6 py-3 border border-white rounded-lg font-semibold hover:bg-white hover:text-blue-800"
            >
              Learn More
            </a>
          </div>

        
          <img
            src="/chatbot.png"
            alt="Chatbot"
            className="w-72 mx-auto mt-10"
          />
        </section>

        {/* our features sectis  */}
        <section id="features" className="py-20 max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Key Features</h2>

          <div className="grid md:grid-cols-3 gap-8">

            {/* feature compoenents */}
            <FeatureCard title="AI Chatbot">
              Users get instant answers using a RAG-based AI chatbot trained on
              your knowledge base.
            </FeatureCard>

            <FeatureCard title="Token System">
              When the bot can’t answer, it creates a query token automatically
              and sends it to the admin.
            </FeatureCard>

            <FeatureCard title="Admin Panel">
              Manage user queries, assign tasks to employees, and track
              resolution status.
            </FeatureCard>

            <FeatureCard title="Employee Panel">
              Employees can view assigned tasks, provide solutions, and resolve
              queries efficiently.
            </FeatureCard>

            <FeatureCard title="Auto-Learning">
              Resolved answers are added into the RAG knowledge base for future
              responses.
            </FeatureCard>

            <FeatureCard title="Analytics">
              Admin gets insights like pending queries, resolved tickets,
              employee efficiency, and more.
            </FeatureCard>

          </div>
        </section>

        {/* hot chito help works*/}
        <section id="how" className="py-20 bg-gray-100">
          <h2 className="text-4xl font-bold text-center mb-12">
            How It Works
          </h2>

          <div className="max-w-4xl mx-auto grid md:grid-cols-4 gap-6 text-center">
            <StepCard number="1">User asks a question in the chatbot.</StepCard>
            <StepCard number="2">RAG searches previous resolved queries.</StepCard>
            <StepCard number="3">If answer exists → chatbot replies.</StepCard>
            <StepCard number="4">
              If not → token generated for Admin → Employee resolves.
            </StepCard>

          </div>
        </section>
        <section className="py-20 max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-5">
            Powered by RAG (Retrieval-Augmented Generation)
          </h2>

          <p className="text-lg max-w-3xl mx-auto text-gray-600">
            Our chatbot becomes smarter every day. Every resolved query is added
            into the knowledge base, allowing the system to automatically answer
            future questions without admin or employee intervention.
          </p>

          <img
            src="https://cdn-icons-png.flaticon.com/512/10251/10251407.png"
            alt="RAG"
            className="w-52 mx-auto mt-8"
          />
        </section>
        <section className="py-20 text-center bg-blue-700 text-white">
          <h2 className="text-4xl font-bold mb-4">Ready to Build Your AI Chatbot?</h2>

          <p className="text-xl mb-6 opacity-90">
            Start your journey with our intelligent query management system.
          </p>

          <a
            href="/login"
            className="px-8 py-3 bg-white text-blue-700 rounded-lg text-lg font-semibold shadow hover:bg-gray-100"
          >
            Get Started
          </a>
        </section>

      </div>
    </>
  );
}

// small feature box
function FeatureCard({ title, children }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow hover:-translate-y-1 transition">
      <h3 className="text-xl font-semibold mb-3">{title}</h3>
      <p>{children}</p>
    </div>
  );
}

function StepCard({ number, children }) {
  return (
    <div className="p-6 bg-white shadow rounded-lg">
      <h3 className="text-2xl font-bold mb-2">{number}</h3>
      <p>{children}</p>
    </div>
  );
}
