import { Routes, Route } from "react-router-dom";

import AuthLayout from "../layouts/AuthLayout";
import MainLayout from "../layouts/MainLayout";

import Login from "../pages/auth/Login";
import Dashboard from "../pages/dashboard/Dashboard";
import BookDetail from "../pages/books/BookDetail";
import BookCreate from "../pages/books/BookCreate";
import BookEdit from "../pages/books/BookEdit";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Auth */}
      {/* <Route element={<AuthLayout />}>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
      </Route> */}

      {/* After Login */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/books/:id" element={<BookDetail />} />
        <Route path="/books/:id/edit" element={<BookEdit />} />
        <Route path="/books/create" element={<BookCreate />} />
      </Route>
    </Routes>
  );
}
