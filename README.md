# Event Organizer

React + Vite + React Router. Data is served by json-server and saved to `db.json`.

## Run
```
npm install
npm run api    # terminal 1 -> http://localhost:3001
npm run dev    # terminal 2 -> http://localhost:5173
```
To use another API address, set `VITE_API_URL` in a `.env` file.

## Structure
- `src/api/client.js` – fetch wrapper
- `src/context/DataContext.jsx` – shared events/participants + CRUD + capacity rule
- `src/hooks/` – useForm, useDebounce, useEventAvailability
- `src/utils/` – validation, capacity, date formatting
- `src/components/` – Layout, FormField, StatusMessages, EventCard, EventForm, ParticipantForm, ParticipantTable
- `src/pages/` – event list, event details, event form, participants, participant form, not found
