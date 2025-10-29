# 🦷 Sakthi Dental Clinic - Complete Management System

<div align="center">

![Dental Clinic](https://img.shields.io/badge/Dental-Clinic-blue?style=for-the-badge)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

A modern, full-stack dental clinic management system with separate user and admin portals.

[Features](#-features) • [Installation](#-installation) • [Usage](#-usage) • [Tech Stack](#-tech-stack) • [Screenshots](#-screenshots)

</div>

---

## 📋 Table of Contents

- [About](#-about)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Installation](#-installation)
- [Usage](#-usage)
- [Project Structure](#-project-structure)
- [API Endpoints](#-api-endpoints)
- [Screenshots](#-screenshots)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🏥 About

**Sakthi Dental Clinic Management System** is a comprehensive web application designed to streamline dental clinic operations. It features:

- **User Portal** - For patients to book appointments, contact the clinic, and view services
- **Admin Panel** - For clinic staff to manage appointments, contacts, and clinic settings
- **MongoDB Database** - For secure data storage and management
- **RESTful API** - For seamless communication between frontend and backend

---

## ✨ Features

### 👥 User Portal

- 🏠 **Home Page** - Beautiful landing page with clinic information
- 📅 **Appointment Booking** - Easy online appointment scheduling
- 📧 **Contact Form** - Direct communication with clinic staff
- ❓ **FAQ Section** - Common questions with smooth accordion
- 🌙 **Dark Mode** - Toggle between light and dark themes
- 📱 **Responsive Design** - Works on all devices

### 🔐 Admin Panel

- 📊 **Dashboard** - Real-time statistics and recent activities
- 📋 **Appointment Management** - View, filter, and update appointments
- 💬 **Contact Management** - Handle patient inquiries
- 🔍 **Advanced Filtering** - Search by name, email, phone, or status
- ⚙️ **Settings** - Update profile and change password
- 🔒 **Secure Authentication** - Protected admin routes

---

## 🛠️ Tech Stack

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern styling
- **JavaScript (ES6+)** - Interactive functionality
- **Tailwind CSS** - Utility-first CSS framework
- **Font Awesome** - Icon library

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

---

## 📦 Installation

### Prerequisites

- **Node.js** (v14 or higher)
- **MongoDB** (v4 or higher)
- **npm** or **yarn**

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/sakthi-dental-clinic.git
   cd sakthi-dental-clinic
   ```

2. **Install dependencies for User Backend**
   ```bash
   cd user/backend
   npm install
   ```

3. **Install dependencies for Admin Backend**
   ```bash
   cd ../../admin/backend
   npm install
   ```

4. **Set up MongoDB**
   - Install MongoDB locally or use MongoDB Atlas
   - Create a database named `sakthi_dental_clinic`

5. **Configure environment variables** (Optional)
   
   Create `.env` files in both backend folders if needed:
   
   **user/backend/.env:**
   ```env
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/sakthi_dental_clinic
   ```
   
   **admin/backend/.env:**
   ```env
   PORT=4000
   MONGODB_URI=mongodb://localhost:27017/sakthi_dental_clinic
   ```

6. **Start the servers**
   
   **Terminal 1 - User Backend:**
   ```bash
   cd user/backend
   npm run dev
   ```
   
   **Terminal 2 - Admin Backend:**
   ```bash
   cd admin/backend
   npm run dev
   ```

7. **Access the application**
   - User Portal: http://localhost:3000/index.html
   - Admin Panel: http://localhost:4000/login.html

---

## 🚀 Usage

### User Portal

1. Navigate to http://localhost:3000/index.html
2. Browse services, treatments, and FAQs
3. Book an appointment via the appointment page
4. Contact the clinic using the contact form

### Admin Panel

1. Navigate to http://localhost:4000/login.html
2. Login with default credentials:
   - **Email:** `admin@clinic.com`
   - **Password:** `admin123`
3. View dashboard statistics
4. Manage appointments and contacts
5. Update profile and settings

---

## 📁 Project Structure

```
Sakthi_Dental_Clinic/
│
├── user/                          # User Module
│   ├── frontend/                  # User Frontend
│   │   ├── index.html            # Home page
│   │   ├── about.html            # About page
│   │   ├── treatments.html       # Treatments page
│   │   ├── faqs.html             # FAQs page
│   │   ├── contact.html          # Contact page
│   │   ├── appointment.html      # Appointment booking
│   │   ├── privacy.html          # Privacy policy
│   │   ├── script.js             # Main JavaScript
│   │   └── styles.css            # Custom styles
│   └── backend/                   # User Backend (Port 3000)
│       ├── server.js             # Server entry point
│       ├── package.json          # Dependencies
│       └── routes/
│           ├── appointments.js   # Appointment routes
│           └── contact.js        # Contact routes
│
├── admin/                         # Admin Module
│   ├── frontend/                  # Admin Frontend
│   │   ├── login.html            # Login page
│   │   ├── dashboard.html        # Dashboard
│   │   ├── appointments.html     # Manage appointments
│   │   ├── contacts.html         # Manage contacts
│   │   └── settings.html         # Settings page
│   └── backend/                   # Admin Backend (Port 4000)
│       ├── server.js             # Server entry point
│       ├── package.json          # Dependencies
│       └── routes/
│           ├── admin.js          # Admin routes
│           ├── appointments.js   # Appointment management
│           ├── contacts.js       # Contact management
│           └── settings.js       # Settings routes
│
├── shared/                        # Shared Resources
│   ├── config/
│   │   └── database.js           # Database configuration
│   └── models/
│       ├── Appointment.js        # Appointment model
│       └── Contact.js            # Contact model
│
├── assets/                        # Static Assets
│   └── images/
│       └── SDC Logo.png          # Clinic logo
│
├── .gitignore                     # Git ignore file
├── README.md                      # This file
└── PROJECT_COMPLETE.md            # Detailed documentation
```

---

## 🔌 API Endpoints

### User Backend (Port 3000)

#### Appointments
- `POST /api/appointments` - Create new appointment
- `GET /api/appointments` - Get all appointments
- `GET /api/appointments/:id` - Get single appointment

#### Contacts
- `POST /api/contact` - Submit contact form

### Admin Backend (Port 4000)

#### Admin
- `POST /api/admin/login` - Admin login
- `GET /api/admin/dashboard` - Get dashboard stats

#### Appointments
- `GET /api/appointments` - Get all appointments (with filters)
- `GET /api/appointments/:id` - Get single appointment
- `PATCH /api/appointments/:id/status` - Update appointment status
- `DELETE /api/appointments/:id` - Delete appointment

#### Contacts
- `GET /api/contacts` - Get all contacts (with filters)
- `GET /api/contacts/:id` - Get single contact
- `PATCH /api/contacts/:id/status` - Update contact status
- `DELETE /api/contacts/:id` - Delete contact

#### Settings
- `GET /api/settings/profile` - Get admin profile
- `PUT /api/settings/profile` - Update admin profile
- `PUT /api/settings/password` - Change password

---

## 📸 Screenshots

### User Portal
- **Home Page** - Modern landing page with services
- **Appointment Booking** - Easy-to-use booking form
- **FAQs** - Interactive accordion with 14 questions

### Admin Panel
- **Dashboard** - Real-time statistics and recent activities
- **Appointments** - Manage all appointments with filters
- **Contacts** - Handle patient inquiries
- **Settings** - Update profile and change password

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a new branch (`git checkout -b feature/YourFeature`)
3. Commit your changes (`git commit -m 'Add some feature'`)
4. Push to the branch (`git push origin feature/YourFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com

---

## 🙏 Acknowledgments

- Tailwind CSS for the amazing utility-first CSS framework
- Font Awesome for the beautiful icons
- MongoDB for the robust database solution
- Express.js for the excellent web framework

---

## 📞 Support

If you have any questions or need help, please:
- Open an issue on GitHub
- Check the [PROJECT_COMPLETE.md](PROJECT_COMPLETE.md) for detailed documentation
- Contact the development team

---

<div align="center">

**Made with ❤️ for Sakthi Dental Clinic**

⭐ Star this repo if you find it helpful!

</div>
