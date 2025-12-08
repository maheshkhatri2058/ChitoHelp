# ChitoHelp – Smart Query & Ticket Management System

ChitoHelp is a lightweight query-handling system built with an AI-powered chatbot and a simple ticket workflow for admin and employees.  
The idea is straightforward: if the bot can answer the user’s question from the knowledge base, it replies instantly.  
If not, the system creates a support token so the admin or an assigned employee can handle it manually.

This keeps repeated queries automated while still allowing human intervention for new problems.

---

## 🚀 Features

### Chatbot (RAG-Based)
- Reads answers from a text-based knowledge base.
- Returns instant replies when a matching answer is found.
- Falls back to ticket creation when no answer exists.

### Ticketing Workflow
- Auto-generates a ticket when the chatbot doesn’t know the answer.
- Admin can view all tickets and assign them to employees.
- Employees can update ticket status and add resolutions.

### Role-Based Dashboard
- **Admin Dashboard**: Manage users, tickets, and assignments.
- **Employee Dashboard**: View assigned tickets and respond.
- **User Panel**: Ask queries and track ticket status.

### Knowledge Base System
- Backend contains multiple `.txt` files.
- Chatbot scans and matches user queries with the KB.
- Easy to update—just edit the text files.


## 🏗️ Tech Stack

**Frontend**
- React.js / Next.js  
- Tailwind CSS  


**Backend**
- Node.js  
- Express.js  
- MongoDB (Mongoose)  
- JWT Authentication  
- Bcrypt for password hashing  

**AI / RAG**
- Custom retrieval system  
- Text file parsing  
- Keyword + semantic matching  

