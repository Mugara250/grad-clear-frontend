import { readError } from "../api/api";

export default function showError(err) {
  if (err.response) {
    const data = err.response.data;
    const text =
      typeof data === "string"
        ? data
        : data?.message || data?.error || "Request failed";
    return err.response.status + ": " + text;
  }
  return readError(err);
}
