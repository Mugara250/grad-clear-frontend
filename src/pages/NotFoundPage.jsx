import { Link } from "react-router";

const NotFoundPage = () => {
  return (
    <div>
      <h2>Page not found</h2>
      <Link to="/">Back to Home</Link>
    </div>
  );
};

export default NotFoundPage;
