# 📊 Mini CRM - Client Lead Management System

A full-stack web application for managing client leads, built with React.js, Node.js/Express, and MongoDB. This is a complete CRM solution designed for freelancers, agencies, and startups to track and manage incoming leads from contact forms.

## 🎯 Features

✅ **Lead Management**
- Create, read, update, and delete leads
- Track lead status (new → contacted → qualified → converted)
- Organize leads by source (website, email, phone, referral, social media)
- Search and filter leads by name, email, company, and status

✅ **Notes & Follow-ups**
- Add follow-up notes to each lead
- Track follow-up dates
- View all interactions with a lead in one place
- Timestamp tracking for all notes

✅ **Analytics Dashboard**
- Real-time analytics showing:
  - Total number of leads
  - Leads by status
  - Conversion rate
  - Total deal value
  - Win rate

✅ **Secure Admin Panel**
- User authentication with JWT
- Secure login and registration
- Password hashing with bcrypt
- Protected routes and API endpoints

✅ **Responsive Design**
- Mobile-friendly interface
- Works on desktop, tablet, and mobile devices
- Clean and modern UI

## 🛠️ Tech Stack

### Frontend
- **React.js** - UI library
- **React Router** - Navigation
- **Axios** - HTTP client
- **CSS3** - Styling

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### Development Tools
- **npm** - Package manager
- **nodemon** - Development server auto-reload
- **dotenv** - Environment variables

## 📋 Prerequisites

Before you begin, ensure you have installed:
- Node.js (v14 or higher) - [Download](https://nodejs.org/)
- MongoDB (v4.4 or higher) - [Download](https://www.mongodb.com/try/download/community)
- npm (comes with Node.js)
- Git - [Download](https://git-scm.com/)

## 🚀 Installation & Setup

### Step 1: Clone the Repository

```bash
git clone https://github.com/yourusername/mini-crm.git
cd mini-crm
```

### Step 2: Setup Backend

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file from template
copy .env.example .env

# Open .env and update these values:
# - MONGODB_URI: mongodb://localhost:27017/crm-db
# - JWT_SECRET: your-secret-key (choose a strong secret)
# - PORT: 5000
# - NODE_ENV: development

# Start MongoDB (in a separate terminal/command)
# Windows: mongod
# macOS: brew services start mongodb-community
# Linux: mongod

# Start the backend server (from backend directory)
npm run dev
# Server will be running at http://localhost:5000
```

### Step 3: Setup Frontend

```bash
# Open a NEW terminal and navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the React development server
npm start
# App will open at http://localhost:3000
```

## 📖 Usage Guide

### Creating Your First Account

1. **Navigate to the Register page**: http://localhost:3000/register
2. **Fill in the registration form**:
   - Username: Your unique username
   - Email: Your email address
   - Password: A strong password
3. **Click Register** - You'll be logged in automatically

### Managing Leads

#### Viewing All Leads
1. Navigate to **Leads** from the header menu
2. View all leads in a table format
3. Use filters to search by:
   - Lead name or email
   - Status (New, Contacted, Qualified, Converted, Lost)
   - Source (Website, Email, Phone, Referral, Social Media)

#### Creating a New Lead
1. Click **+ New Lead** button
2. Fill in the lead details:
   - First Name (required)
   - Last Name (required)
   - Email (required)
   - Phone (optional)
   - Company (optional)
   - Source (where they came from)
3. Click **Create Lead**

#### Viewing Lead Details
1. Click the **View** button on any lead
2. See all lead information
3. Update status by selecting from dropdown
4. Add notes for follow-ups
5. View all interaction history

#### Updating a Lead
1. Click **View** on a lead from the leads list
2. Click **Edit** button
3. Update any fields:
   - Names, phone, company
   - Status
   - Deal value
   - Next follow-up date
4. Click **Save**

#### Adding Notes
1. While viewing a lead, scroll to **Notes** section
2. Type your follow-up note
3. Click **Add Note**
4. Note will appear with the current date and time

#### Checking Dashboard Analytics
1. Navigate to **Dashboard**
2. View statistics:
   - Total leads count
   - New leads
   - Contacted leads
   - Converted leads
   - Lost leads
   - Conversion rate percentage
   - Total deal value

## 🏗️ Project Structure

```
mini-crm/
│
├── backend/
│   ├── models/
│   │   ├── User.js          # User schema and auth
│   │   └── Lead.js          # Lead schema
│   ├── routes/
│   │   ├── authRoutes.js    # Auth endpoints
│   │   └── leadRoutes.js    # Lead endpoints
│   ├── controllers/
│   │   ├── authController.js    # Auth logic
│   │   └── leadController.js    # Lead logic
│   ├── middleware/
│   │   └── auth.js          # JWT verification
│   ├── server.js            # Express server
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.js         # Login page
│   │   │   ├── Register.js      # Register page
│   │   │   ├── Dashboard.js     # Dashboard
│   │   │   ├── Leads.js         # Leads list
│   │   │   ├── LeadDetail.js    # Single lead view
│   │   │   └── LeadForm.js      # Create lead
│   │   ├── components/
│   │   │   ├── Header.js        # Navigation header
│   │   │   ├── ProtectedRoute.js # Private routes
│   │   │   └── LoadingSpinner.js# Loading state
│   │   ├── services/
│   │   │   └── api.js           # API calls
│   │   ├── context/
│   │   │   └── AuthContext.js   # Auth state
│   │   ├── App.js               # Main app component
│   │   ├── index.js             # React entry point
│   │   └── index.css            # Global styles
│   ├── package.json
│   └── .env.example
│
└── README.md                # This file
```

## 🔌 API Endpoints

### Authentication Endpoints

```
POST /api/auth/register
- Register new user
- Body: { username, email, password }
- Response: { success, token, user }

POST /api/auth/login
- Login user
- Body: { email, password }
- Response: { success, token, user }

GET /api/auth/me
- Get current user (requires auth)
- Response: { success, user }
```

### Lead Endpoints

```
GET /api/leads
- Get all leads with filters
- Query params: status, source, search, sortBy
- Response: { success, count, leads }

GET /api/leads/:id
- Get single lead
- Response: { success, lead }

POST /api/leads
- Create new lead
- Body: { firstName, lastName, email, phone, company, source }
- Response: { success, lead }

PUT /api/leads/:id
- Update lead
- Body: { firstName, lastName, phone, company, status, value, nextFollowUp }
- Response: { success, lead }

DELETE /api/leads/:id
- Delete lead
- Response: { success, message }

POST /api/leads/:id/notes
- Add note to lead
- Body: { text }
- Response: { success, lead }

GET /api/leads/analytics/summary
- Get analytics data
- Response: { success, analytics }
```

## 🔐 Security Features

- ✅ **JWT Authentication** - Secure token-based authentication
- ✅ **Password Hashing** - Passwords hashed with bcrypt
- ✅ **Protected Routes** - Only authenticated users can access
- ✅ **CORS Protection** - Restricted to approved domains
- ✅ **Input Validation** - Server-side validation on all inputs
- ✅ **Error Handling** - Secure error messages

## 🎨 Customization

### Changing Colors
Edit the CSS variables in `frontend/src/index.css`:

```css
:root {
  --primary-color: #2563eb;
  --secondary-color: #1e40af;
  --success-color: #10b981;
  --danger-color: #ef4444;
  /* ... more colors ... */
}
```

### Changing Database
1. Update `MONGODB_URI` in backend `.env`
2. Or use MongoDB Atlas connection string:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/crm-db
   ```

## 🐛 Troubleshooting

### "Cannot connect to MongoDB"
- Ensure MongoDB is running
- Check `MONGODB_URI` in `.env` file
- Verify MongoDB is installed

### "API is not responding"
- Check if backend server is running on port 5000
- Verify `.env` file exists in backend folder
- Check console for error messages

### "Login not working"
- Clear browser cache/cookies
- Check network tab in DevTools
- Verify backend is running

### "Port already in use"
- Backend: Change `PORT` in `.env` (e.g., 5001)
- Frontend: Use `PORT=3001 npm start` for React

## 📈 Scaling & Deployment

### For Production

1. **Environment Variables**
   - Use strong `JWT_SECRET`
   - Use MongoDB Atlas or managed service
   - Set `NODE_ENV=production`

2. **Database Indexing**
   - Leads are indexed on email and status
   - Add more indexes based on query patterns

3. **Frontend Build**
   ```bash
   cd frontend
   npm run build
   # Outputs optimized production build to 'build' folder
   ```

4. **Deployment Options**
   - **Backend**: Heroku, Railway, Render, AWS EC2
   - **Frontend**: Vercel, Netlify, GitHub Pages
   - **Database**: MongoDB Atlas, AWS DocumentDB

## 📚 Learning Resources

- React Documentation: https://react.dev/
- Express.js Guide: https://expressjs.com/
- MongoDB Manual: https://docs.mongodb.com/manual/
- JWT Explanation: https://jwt.io/introduction
- REST API Best Practices: https://restfulapi.net/

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the MIT License.

## 🎓 Learning Outcomes

By building this Mini CRM, you'll learn:
- ✅ Full-stack web development
- ✅ RESTful API design
- ✅ Database modeling with MongoDB
- ✅ User authentication & authorization
- ✅ React component architecture
- ✅ State management
- ✅ Form handling
- ✅ Error handling & validation
- ✅ Responsive web design
- ✅ Git and GitHub workflow

## 📞 Support

If you encounter any issues:
1. Check the troubleshooting section
2. Review error messages in console
3. Check backend logs
4. Create an issue on GitHub

## 🎯 Next Steps

### Features to Add
- [ ] Email notifications for follow-ups
- [ ] PDF export of lead information
- [ ] Advanced filtering with saved views
- [ ] Lead scoring system
- [ ] Integration with email (Gmail, Outlook)
- [ ] Mobile app version
- [ ] AI-powered lead suggestions
- [ ] Team collaboration features
- [ ] Custom fields configuration
- [ ] Bulk import/export (CSV)

### Improvements
- [ ] Add unit and integration tests
- [ ] Implement caching
- [ ] Add rate limiting
- [ ] Implement audit logging
- [ ] Add two-factor authentication
- [ ] Create admin dashboard
- [ ] Add real-time notifications
- [ ] Implement WebSocket for live updates

---

**Made with ❤️ by Future Interns**

Happy coding! If you find this helpful, don't forget to star the repository! ⭐

For More Resources: https://www.linkedin.com/company/future-interns/
