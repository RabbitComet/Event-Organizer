import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import EventListPage from "./pages/EventListPage.jsx";
import EventDetailsPage from "./pages/EventDetailsPage.jsx";
import EventFormPage from "./pages/EventFormPage.jsx";
import ParticipantsPage from "./pages/ParticipantsPage.jsx";
import ParticipantFormPage from "./pages/ParticipantFormPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<EventListPage />} />
        <Route path="events/new" element={<EventFormPage />} />
        <Route path="events/:id" element={<EventDetailsPage />} />
        <Route path="events/:id/edit" element={<EventFormPage />} />
        <Route path="participants" element={<ParticipantsPage />} />
        <Route path="participants/new" element={<ParticipantFormPage />} />
        <Route path="participants/:id/edit" element={<ParticipantFormPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
