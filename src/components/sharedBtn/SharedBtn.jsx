import { Link } from "react-router";

export default function SharedBtn({ className, to, text }) {
  return (
    <Link className={className} to={to}>
      {text}
    </Link>
  );
}