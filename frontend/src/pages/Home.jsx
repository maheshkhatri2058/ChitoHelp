import Navbar from '../components/Navbar';

export default function Home() {
  return (
    <>
    <Navbar/>
    <div className="bg-gray-50 text-gray-800">

      {/* HERO SECTION */}
      <section className="pt-24 pb-20 text-center bg-gradient-to-b from-blue-600 to-blue-800 text-white">
        <h1 className="text-5xl font-bold mb-4">
          Smart Query Management System
        </h1>
        <p className="text-xl max-w-2xl mx-auto opacity-90">
          AI-powered chatbot that solves user queries instantly using RAG, 
          and assigns unresolved issues to the Admin & Employees.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <a href="/login" className="px-6 py-3 bg-white text-blue-700 rounded-lg font-semibold shadow hover:bg-gray-100">
            Get Started
          </a>
          <a href="#features" className="px-6 py-3 border border-white rounded-lg font-semibold hover:bg-white hover:text-blue-800">
            Learn More
          </a>
        </div>

        <img 
          src="/chatbot.png"
          alt="Chatbot"
          className="w-72 mx-auto mt-10"
        />
      </section>

      {/* FEATURES */}
      <section id="features" className="py-20 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">Key Features</h2>

        <div className="grid md:grid-cols-3 gap-8">
          
          <div className="bg-white p-6 rounded-xl shadow hover:-translate-y-1 transition">
            <h3 className="text-xl font-semibold mb-3">🤖 AI Chatbot</h3>
            <p>
              Users get instant answers using a RAG-based AI chatbot trained on your knowledge base.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:-translate-y-1 transition">
            <h3 className="text-xl font-semibold mb-3">📩 Token System</h3>
            <p>
              When the bot can’t answer, it creates a query token automatically and sends it to the admin.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:-translate-y-1 transition">
            <h3 className="text-xl font-semibold mb-3">👨‍💼 Admin Panel</h3>
            <p>
              Manage user queries, assign tasks to employees, and track resolution status.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:-translate-y-1 transition">
            <h3 className="text-xl font-semibold mb-3">👨‍🔧 Employee Panel</h3>
            <p>
              Employees can view assigned tasks, provide solutions, and resolve queries efficiently.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:-translate-y-1 transition">
            <h3 className="text-xl font-semibold mb-3">📚 Auto-Learning</h3>
            <p>
              Resolved answers are added into the RAG knowledge base for future responses.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:-translate-y-1 transition">
            <h3 className="text-xl font-semibold mb-3">📊 Analytics</h3>
            <p>
              Admin gets insights like pending queries, resolved tickets, employee efficiency and more.
            </p>
          </div>

        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="py-20 bg-gray-100">
        <h2 className="text-4xl font-bold text-center mb-12">How It Works</h2>

        <div className="max-w-4xl mx-auto grid md:grid-cols-4 gap-6 text-center">

          <div className="p-6 bg-white shadow rounded-lg">
            <h3 className="text-2xl font-bold mb-2">1</h3>
            <p>User asks a question in the chatbot.</p>
          </div>

          <div className="p-6 bg-white shadow rounded-lg">
            <h3 className="text-2xl font-bold mb-2">2</h3>
            <p>RAG searches previous resolved queries.</p>
          </div>

          <div className="p-6 bg-white shadow rounded-lg">
            <h3 className="text-2xl font-bold mb-2">3</h3>
            <p>If answer exists → chatbot replies.</p>
          </div>

          <div className="p-6 bg-white shadow rounded-lg">
            <h3 className="text-2xl font-bold mb-2">4</h3>
            <p>If not → token generated for Admin → Employee resolves.</p>
          </div>

        </div>
      </section>
      

      {/* RAG SECTION */}
      <section className="py-20 max-w-5xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-5">Powered by RAG (Retrieval-Augmented Generation)</h2>
        <p className="text-lg max-w-3xl mx-auto text-gray-600">
          Our chatbot becomes smarter every day. Every resolved query is added into the knowledge base, 
          allowing the system to automatically answer future questions without admin or employee intervention.
        </p>

        <img
          src="https://cdn-icons-png.flaticon.com/512/10251/10251407.png"
          alt="RAG"
          className="w-52 mx-auto mt-8"
        />
      </section>

      {/* CTA */}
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
