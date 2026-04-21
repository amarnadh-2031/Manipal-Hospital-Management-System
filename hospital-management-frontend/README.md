# Manipal Super Speciality Hospital - Frontend

A premium hospital management frontend built with React, featuring appointment booking, doctor listings, patient dashboard, and admin panel.

## Features

- **Home** - Hospital info, specialties, call-to-action
- **Doctors** - Searchable/filterable doctor cards with booking
- **Appointment** - Working appointment booking (patient name, doctor, date, time)
- **Dashboard** - Stats, upcoming appointments, quick actions, notifications
- **Profile** - User info and appointment history
- **Billing** - Appointment charges and invoices
- **Admin Panel** - View/manage all appointments
- **Contact** - Hospital address and contact form
- **Login/Signup** - Simple auth (demo mode)

## Tech Stack

- React 18
- React Router v6
- Vite
- CSS (custom variables, responsive design)

## Setup

```bash
cd hospital-management-frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Build

```bash
npm run build
npm run preview
```

## Demo Login

- Use any email/password to login
- Use `admin@example.com` to access Admin Panel

## Project Structure

```
src/
├── components/     Navbar, Footer, DoctorCard, Sidebar, DashboardLayout
├── pages/          Home, Login, Signup, Dashboard, Doctors, Appointment, etc.
├── data/           doctors.js
├── context/        AppContext (user, appointments state)
├── App.jsx
└── main.jsx
```
