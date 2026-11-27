import { Routes, Route } from "react-router";
import Layout from "./components/Layout.jsx";
import { Home, Orthodontics, Results, Doctor, Reviews, Videos, Blog, Article, Gulf, SmileCheck, Book, NotFound } from "./pages/pages.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="orthodontics" element={<Orthodontics />} />
        <Route path="results" element={<Results />} />
        <Route path="doctor" element={<Doctor />} />
        <Route path="reviews" element={<Reviews />} />
        <Route path="videos" element={<Videos />} />
        <Route path="blog" element={<Blog />} />
        <Route path="blog/:slug" element={<Article />} />
        <Route path="gulf-patients" element={<Gulf />} />
        <Route path="smile-check" element={<SmileCheck />} />
        <Route path="book" element={<Book />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
