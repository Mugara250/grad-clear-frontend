import { Link } from "react-router";

const NotFoundPage = () => {
  return (
    <div>
      <h2>Page not found</h2>
      <Link
        to="/"
        className="text-gray-600 hover:text-gray-900 hover:underline"
      >
        Back to Home
      </Link>
    </div>
  );
};

export default NotFoundPage;
