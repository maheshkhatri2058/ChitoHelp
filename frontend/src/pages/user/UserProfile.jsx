import FloatingChatbot from "../../components/FloatingChatbot";

export default function UserProfile() {
  return (
    <div className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-2xl font-bold">User Profile</h1>
      
      {/* Floating chatbot */}
      <FloatingChatbot />
    </div>
  );
}
