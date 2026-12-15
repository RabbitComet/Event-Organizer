import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useData } from "../context/DataContext.jsx";
import { useDebounce } from "../hooks/useDebounce.js";
import EventCard from "../components/EventCard.jsx";
import { Loading, ErrorBox, Empty } from "../components/StatusMessages.jsx";

export default function EventListPage() {
  const { events, status, error, reload } = useData();
  const [search, setSearch] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [sort, setSort] = useState("asc");
  const q = useDebounce(search).trim().toLowerCase();

  const visible = useMemo(() => {
    return events
      .filter((e) => !q || e.title.toLowerCase().includes(q) || e.location.toLowerCase().includes(q))
      .filter((e) => !from || e.date >= from)
      .filter((e) => !to || e.date <= to)
      .sort((a, b) => (sort === "asc" ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date)));
  }, [events, q, from, to, sort]);

  function clearFilters() {
    setSearch(""); setFrom(""); setTo(""); setSort("asc");
  }

  return (
    <section>
      <div className="page-head">
        <h1>Events</h1>
        <Link to="/events/new" className="button">New event</Link>
      </div>

      {status === "loading" && <Loading text="Loading events…" />}
      {status === "error" && <ErrorBox message={error} onRetry={reload} />}

      {status === "ready" && events.length === 0 && (
        <Empty title="No events yet">
          <Link to="/events/new" className="button">Create your first event</Link>
        </Empty>
      )}

      {status === "ready" && events.length > 0 && (
        <>
          <form className="filters" role="search" onSubmit={(e) => e.preventDefault()}>
            <div className="field">
              <label htmlFor="search">Search events</label>
              <input id="search" type="search" value={search}
                onChange={(e) => setSearch(e.target.value)} placeholder="Title or location" />
            </div>
            <div className="field">
              <label htmlFor="from">From date</label>
              <input id="from" type="date" value={from} onChange={(e) => setFrom(e.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="to">To date</label>
              <input id="to" type="date" value={to} onChange={(e) => setTo(e.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="sort">Sort by date</label>
              <select id="sort" value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="asc">Soonest first</option>
                <option value="desc">Latest first</option>
              </select>
            </div>
          </form>

          <p aria-live="polite" className="count">
            {visible.length} event{visible.length === 1 ? "" : "s"} shown
          </p>

          {visible.length === 0 ? (
            <Empty title="No events match your filters">
              <button onClick={clearFilters}>Clear filters</button>
            </Empty>
          ) : (
            <ul className="card-grid">
              {visible.map((e) => <EventCard key={e.id} eventId={e.id} />)}
            </ul>
          )}
        </>
      )}
    </section>
  );
}
