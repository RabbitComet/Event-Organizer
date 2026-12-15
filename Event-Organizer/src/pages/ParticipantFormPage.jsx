import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useData } from "../context/DataContext.jsx";
import ParticipantForm from "../components/ParticipantForm.jsx";
import { Loading, ErrorBox, Empty } from "../components/StatusMessages.jsx";

export default function ParticipantFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { participants, status, error, reload, addParticipant, updateParticipant } = useData();

  if (status === "loading") return <Loading />;
  if (status === "error") return <ErrorBox message={error} onRetry={reload} />;

  const existing = isEdit ? participants.find((p) => p.id === Number(id)) : null;
  if (isEdit && !existing) {
    return <Empty title="Participant not found"><Link to="/participants">Back to participants</Link></Empty>;
  }

  const initial = existing
    ? { ...existing, eventId: String(existing.eventId) }
    : { name: "", email: "", eventId: params.get("eventId") ?? "", status: "active" };

  async function save(data) {
    if (isEdit) await updateParticipant(existing.id, data);
    else await addParticipant(data);
    navigate(`/events/${data.eventId}`);
  }

  return (
    <section>
      <h1>{isEdit ? "Edit participant" : "New participant"}</h1>
      <ParticipantForm initial={initial} onSave={save}
        submitLabel={isEdit ? "Save changes" : "Register participant"} />
    </section>
  );
}
