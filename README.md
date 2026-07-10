# React Demo App

A responsive React application built as part of a technical interview task. The application demonstrates authentication, routing, API integration, search functionality, state management using Context API, and unit testing with Jest and React Testing Library.

---

## Features

### Login Page
- Phone number validation
- Accepts only valid login number:
  - `+254712345678`
- Displays appropriate error messages
- Protected authentication using Context API
- Redirects authenticated users to the Main Page

### Main Page
- Fetches users from JSONPlaceholder API
- Displays a responsive list of users
- Dynamic search functionality
- Loading and error handling
- Logout functionality
- Navigate to user details

### Detail Page
- Displays complete user information
- Fetches user details by ID
- Back button to return to the Main Page

### Additional Features
- Responsive UI
- Modern Glassmorphism design
- Animated backgrounds
- Protected Routes
- Clean folder structure
- Unit Testing using Jest and React Testing Library

---

## Technologies Used

- React
- Vite
- React Router DOM
- Axios
- Context API
- JavaScript (ES6+)
- HTML5
- CSS3
- Jest
- React Testing Library

---

## Project Structure

```
src/
│
├── context/
│   └── AuthContext.jsx
│
├── Pages/
│   ├── Login.jsx
│   ├── Mains.jsx
│   └── Detail.jsx
│
├── services/
│   └── api.js
│
├── styles/
│   ├── Login.css
│   ├── Main.css
│   └── Detail.css
│
├── tests/
│   ├── Login.test.jsx
│   ├── Main.test.jsx
│   ├── Detail.test.jsx
│   └── test-utils.jsx
│
├── App.jsx
├── main.jsx
└── index.css
```

---

## Installation

Clone the repository

```bash
git clone <your-github-repository-url>
```

Go to the project folder

```bash
cd react-demo-app
```

Install dependencies

```bash
npm install
```

---

## Run the Application

```bash
npm run dev
```

The application will start on:

```
http://localhost:5173
```

---

## Build for Production

```bash
npm run build
```

Preview production build

```bash
npm run preview
```

---

## Running Tests

Run all unit tests

```bash
npx jest
```

or

```bash
npm test
```

---

## API Used

JSONPlaceholder

```
https://jsonplaceholder.typicode.com/users
```

---

## Login Credentials

Valid Phone Number

```
+254712345678
```

Any other number will display an error message.

---

## Validation

- Phone number is required
- Phone number must start with `+254`
- Only the valid mock phone number allows login

---

## Testing

The project includes unit tests for:

- Login Page
- Main Page
- Detail Page

Testing tools used:

- Jest
- React Testing Library

---

## Highlights

- Functional Components
- React Hooks
- Context API
- API Integration with Axios
- Protected Routing
- Dynamic Search
- Loading & Error States
- Responsive Design
- Modern Glassmorphism UI
- Clean and Modular Code
- Unit Tested

---

## Author

**Tanishq Katiyar**

GitHub: https://github.com/tanishqkatiyar-sys

LinkedIn: https://www.linkedin.com/in/tanishq-katiyar-46220029a/

---

## License

This project was developed for a Frontend Technical Interview Task.