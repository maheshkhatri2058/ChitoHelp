# 📌 **ChitoHelp – AI-Powered Enquiry & Ticketing Chatbot System**

ChitoHelp is an intelligent chatbot system designed to handle student enquiries, provide instant responses from a custom knowledge base, and automatically generate support tickets when the answer is not available.
The system ensures fast resolution, admin/employee assignment, and full backend–frontend integration.

---

## 🚀 **Features**

### 🔹 **1. Smart Chatbot (RAG-Powered / Knowledge Base Driven)**

* Answers user queries using a local knowledge base.
* Retrieves the most relevant information using embeddings or keyword matching.
* If the chatbot cannot answer → it automatically creates a **support ticket**.

### 🔹 **2. Automated Ticketing System**

* Generates tickets for unresolved queries.
* Tickets include: user ID, query, status, assigned employee, and priority.
* Users can track ticket status from their dashboard.

### 🔹 **3. Admin Dashboard**

* View all tickets in the system.
* Assign tickets to employees.
* Update statuses (Pending → In Progress → Resolved).
* Manage knowledge base files (optional future feature).

### 🔹 **4. Employee Dashboard**

* Employees can view only **their assigned tickets**.
* Update ticket progress or resolution.
* Add notes for communication.

### 🔹 **5. Authentication System**

* Login for Admin, Employee, and Users using JWT.
* Role-based protected routes.
* Secure password storage with bcrypt.

### 🔹 **6. Knowledge Base Folder Integration**

* Multiple `.txt` files stored in backend.
* Chatbot reads and searches content to generate responses.
* Super easy to update content—just edit text files.

---

## 🏗️ **Tech Stack**

### **Frontend**

* React.js / Next.js
* Tailwind CSS
### **Backend**

* Node.js
* Express.js
* JWT Authentication
* Bcrypt for hashing
* MongoDB / Mongoose

### **AI / Chatbot**

* Custom RAG System
* Local Knowledge Base Reader
* Text File Parsing
* Intelligent Ticket Generator


## ⚙️ **How ChitoHelp Works (Workflow)**

1. User enters a query.
2. Chatbot checks the knowledge base for an answer.
3. If answer found → returns it immediately.
4. If answer NOT found → chatbot creates a ticket.
5. Admin reviews ticket and assigns to an employee.
6. Employee resolves issue and updates ticket status.
7. User gets notified of progress and resolution.

---

## 🙌 **Future Enhancements**

* Admin can edit knowledge base files from dashboard.
* AI-based automatic ticket assignment.
* Email/SMS notifications for ticket updates.
* Dashboard analytics for admin.
* Multi-language chatbot responses.



🔥 A **README with images and diagrams**
🔥 A version specially written for **GitHub trending style**

Just tell me!
