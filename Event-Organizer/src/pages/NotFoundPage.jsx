import { Link } from "react-router-dom";
import { Empty } from "../components/StatusMessages.jsx";

export default function NotFoundPage() {
  return (
    <Empty title="Page not found">
      <Link to="/">Go to events</Link>
    </Empty>
  );
}
