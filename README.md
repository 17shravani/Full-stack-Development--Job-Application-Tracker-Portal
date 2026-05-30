# Job Application Tracker Portal 🚀
<img width="1919" height="921" alt="P1 Outout-2" src="https://github.com/user-attachments/assets/2d344c88-b77f-4bce-aa6c-aff2b4b4187b" />

## 📋 Project Overview

A full-stack web application that helps job seekers track their job applications, manage interview stages, set reminders, and analyze their job search progress with AI-powered insights.

## 🎯 Problem Statement

Job seekers juggle dozens of applications across multiple platforms (LinkedIn, Indeed, company portals, etc.). Current solutions are fragmented:
- Spreadsheets are manual and error-prone
- Email tracking is disorganized
- Deadlines get missed
- Interview preparation is scattered
- No analytics on application funnel

**This portal solves these problems by providing:**
- Centralized application tracking
- Automated reminders for interviews and deadlines
- Visual pipeline management (Kanban-style)
- AI-powered keyword extraction from job descriptions
- Analytics dashboard with funnel metrics
- Document management per application

## 🌟 Key Features

### Core Features
- ✅ User Authentication (JWT-based)
- ✅ Job Application CRUD Operations
- ✅ Multi-stage Pipeline (Saved → Applied → OA → Interview → Offer)
- ✅ Kanban Board View
- ✅ Dashboard with Analytics
- ✅ Search and Filter Applications
- ✅ Task & Reminder System
- ✅ Contact Management per Company
- ✅ Document Upload (Resumes/Cover Letters)
- ✅ Notes per Application

### Advanced Features
- 🤖 AI Keyword Extraction from Job Descriptions
- 📊 Funnel Analytics (Response Rate, Conversion Rate)
- 📅 ICS Calendar Export for Reminders
- 📈 Weekly Application Velocity
- 🎯 Resume Match Score
- 📧 Email Notifications (Configurable)

## 🛠 Tech Stack

### Frontend
- **React.js** - UI Framework
- **Tailwind CSS** - Styling
- **Axios** - HTTP Client
- **React Router** - Navigation
- **Recharts** - Data Visualization
- **Framer Motion** - Animations

### Backend
- **Node.js** - Runtime
- **Express.js** - Web Framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Bcrypt** - Password Hashing
- **Multer** - File Uploads
- **BullMQ** - Job Queue (Reminders)
- **Redis** - Queue Backend

### AI/ML (Optional)
- **Python/FastAPI** - NLP Microservice
- **Regex/SpaCy** - Keyword Extraction

### DevOps
- **Docker** - Containerization
- **Docker Compose** - Multi-container Orchestration

## 📁 Project Structure

```
Job-Application-Tracker-Portal/
├── client/                          # React Frontend
│   ├── public/
│   │   ├── index.html
│   │   └── manifest.json           # PWA Manifest
│   ├── src/
│   │   ├── components/
│   │   │   ├── Auth/
│   │   │   │   ├── Login.jsx
│   │   │   │   └── Register.jsx
│   │   │   ├── Dashboard/
│   │   │   │   ├── Dashboard.jsx
│   │   │   │   ├── KanbanBoard.jsx
│   │   │   │   └── StatsCard.jsx
│   │   │   ├── Applications/
│   │   │   │   ├── ApplicationForm.jsx
│   │   │   │   ├── ApplicationList.jsx
│   │   │   │   ├── ApplicationCard.jsx
│   │   │   │   └── ApplicationDetail.jsx
│   │   │   ├── Tasks/
│   │   │   │   ├── TaskList.jsx
│   │   │   │   └── TaskForm.jsx
│   │   │   └── Common/
│   │   │       ├── Navbar.jsx
│   │   │       ├── Sidebar.jsx
│   │   │       └── Loader.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Applications.jsx
│   │   │   ├── Analytics.jsx
│   │   │   └── Settings.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── utils/
│   │   │   └── helpers.js
│   │   ├── App.jsx
│   │   └── index.js
│   ├── package.json
│   └── tailwind.config.js
│
├── server/                          # Express Backend
│   ├── config/
│   │   ├── db.js                   # MongoDB Connection
│   │   └── redis.js                # Redis Connection
│   ├── models/
│   │   ├── User.js
│   │   ├── Company.js
│   │   ├── Application.js
│   │   ├── Task.js
│   │   ├── Contact.js
│   │   ├── Document.js
│   │   └── Note.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── applications.js
│   │   ├── tasks.js
│   │   ├── contacts.js
│   │   ├── documents.js
│   │   └── analytics.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── applicationController.js
│   │   ├── taskController.js
│   │   └── analyticsController.js
│   ├── middleware/
│   │   ├── auth.js                 # JWT Middleware
│   │   ├── error.js
│   │   └── upload.js               # Multer Config
│   ├── queues/
│   │   └── reminderQueue.js         # BullMQ Setup
│   ├── workers/
│   │   └── reminderWorker.js       # Email/ICS Worker
│   ├── utils/
│   │   ├── keywordExtractor.js     # AI Keyword Extraction
│   │   └── icsGenerator.js         # Calendar Export
│   ├── server.js
│   └── package.json
│
├── nlp-service/                     # Optional AI Microservice
│   ├── app.py                      # FastAPI App
│   ├── requirements.txt
│   └── Dockerfile
│
├── docker-compose.yml               # Multi-container Setup
├── .gitignore
├── .env.example
└── README.md
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v18+)
- MongoDB (v6+)
- Redis (v7+)
- Python 3.9+ (for NLP service, optional)

### Step 1: Clone the Repository
```bash
git clone <your-repo-url>
cd Job-Application-Tracker-Portal
```

### Step 2: Environment Variables
Create `.env` file in root:
```env
# Server
PORT=5000
NODE_ENV=development

# MongoDB
MONGODB_URI=mongodb://localhost:27017/jobtracker

# JWT
JWT_SECRET=your_super_secret_jwt_key_change_this
JWT_EXPIRE=7d

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379

# Email (Optional - for reminders)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password

# NLP Service (Optional)
NLP_URL=http://localhost:8000
```

### Step 3: Backend Setup
```bash
cd server
npm install
```

### Step 4: Frontend Setup
```bash
cd client
npm install
```

### Step 5: NLP Service Setup (Optional)
```bash
cd nlp-service
pip install -r requirements.txt
python app.py
```

### Step 6: Start Services

#### Option A: Using Docker Compose (Recommended)
```bash
docker-compose up -d
```

#### Option B: Manual Setup
```bash
# Terminal 1 - Start MongoDB
mongod

# Terminal 2 - Start Redis
redis-server

# Terminal 3 - Start Backend
cd server
npm run dev

# Terminal 4 - Start Frontend
cd client
npm start
```

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Applications
- `GET /api/applications` - Get all user applications
- `POST /api/applications` - Create new application
- `GET /api/applications/:id` - Get single application
- `PUT /api/applications/:id` - Update application
- `DELETE /api/applications/:id` - Delete application
- `PATCH /api/applications/:id/stage` - Update stage
- `POST /api/applications/:id/extract-keywords` - AI keyword extraction

### Tasks
- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create task
- `PATCH /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

### Contacts
- `GET /api/contacts` - Get all contacts
- `POST /api/contacts` - Create contact
- `PUT /api/contacts/:id` - Update contact
- `DELETE /api/contacts/:id` - Delete contact

### Documents
- `POST /api/documents/upload` - Upload document
- `GET /api/documents/:id` - Get document
- `DELETE /api/documents/:id` - Delete document

### Analytics
- `GET /api/analytics/summary` - Get dashboard summary
- `GET /api/analytics/funnel` - Get funnel metrics
- `GET /api/analytics/velocity` - Get application velocity

## 🎨 UI Screenshots

### 1. Login/Register Page
- Clean, modern authentication interface
- Social login options (future enhancement)

### 2. Dashboard
- Overview cards (Total Applications, Interviews, Offers)
- Recent applications list
- Quick action buttons

### 3. Kanban Board
- Drag-and-drop pipeline view
- Columns: Saved → Applied → OA → Screen → Tech → HM → Offer → Reject
- Card details: Company, Role, Location, Stage

### 4. Application Detail
- Full application information
- Associated tasks
- Uploaded documents
- Notes history
- Contact information

### 5. Analytics Dashboard
- Funnel chart visualization
- Response rate metrics
- Weekly application velocity
- Stage distribution pie chart

## 📊 Database Schema

### User Collection
```javascript
{
  _id: ObjectId,
  email: String (unique),
  password: String (hashed),
  name: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Application Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  companyId: ObjectId (ref: Company),
  roleTitle: String,
  location: String,
  source: String, // LinkedIn, Referral, etc.
  url: String,
  salaryNote: String,
  stage: Enum, // SAVED, APPLIED, OA, SCREEN, TECH, HM, OFFER, REJECT
  statusNote: String,
  jdText: String, // Job description text
  skills: [String], // Extracted keywords
  createdAt: Date,
  updatedAt: Date
}
```

### Task Collection
```javascript
{
  _id: ObjectId,
  applicationId: ObjectId (ref: Application),
  title: String,
  dueAt: Date,
  done: Boolean,
  createdAt: Date
}
```

## 🧪 Testing

### Run Backend Tests
```bash
cd server
npm test
```

### Run Frontend Tests
```bash
cd client
npm test
```

### E2E Testing (Playwright)
```bash
npm run test:e2e
```

## 📈 Learning Outcomes

This project demonstrates:
- ✅ Full-stack development (MERN)
- ✅ RESTful API design
- ✅ Database modeling and relationships
- ✅ JWT authentication and authorization
- ✅ File upload handling
- ✅ Job queues and background processing
- ✅ AI/ML integration (keyword extraction)
- ✅ Data visualization and analytics
- ✅ Responsive UI/UX design
- ✅ Docker containerization
- ✅ Git version control

## 🎓 Interview Preparation

### Key Questions to Prepare:
1. **Explain your project architecture**
2. **How did you implement authentication?**
3. **What database design decisions did you make?**
4. **How does the AI keyword extraction work?**
5. **How do you handle real-time reminders?**
6. **What challenges did you face and how did you solve them?**
7. **How would you scale this application?**

## 🚀 Deployment

### Deploy to Vercel (Frontend)
```bash
cd client
npm run build
vercel
```

### Deploy to Render/Railway (Backend)
```bash
cd server
# Connect GitHub repo
# Set environment variables
# Deploy
```

### Deploy MongoDB Atlas
- Create free cluster
- Get connection string
- Update MONGODB_URI in .env

## 📝 License

MIT License - Feel free to use this project for learning and portfolio purposes.

## 👤 Author

**Your Name**  
Full Stack Developer | MERN Stack Engineer

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📞 Support

For questions or support, please open an issue in the repository.

---

**Built with ❤️ for job seekers everywhere**
