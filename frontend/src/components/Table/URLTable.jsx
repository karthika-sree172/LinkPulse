import { format } from "date-fns";
import { deleteUrl } from "../../services/urlService";

const URLTable = ({ urls = [] }) => {
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this URL?"
    );

    if (!confirmed) return;

    try {
      await deleteUrl(id);

      alert("URL deleted successfully!");

      window.location.reload();
    } catch (error) {
      console.error(error);

      alert("Failed to delete URL");
    }
  };

  return (
    <div className="table-card">
      <div className="table-header">
        <h3>Recent URLs</h3>
      </div>

      <table className="url-table">
        <thead>
          <tr>
            <th>Original URL</th>
            <th>Short URL</th>
            <th>Created</th>
            <th>Clicks</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {urls.length > 0 ? (
            urls.map((url) => (
              <tr key={url._id}>
                <td>
                  <a
                    href={url.originalUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {url.originalUrl}
                  </a>
                </td>

                <td>
                  <a
                    href={`${import.meta.env.VITE_BACKEND_URL}/${url.shortCode}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {url.shortCode}
                  </a>
                </td>

                <td>
                  {format(
                    new Date(url.createdAt),
                    "dd MMM yyyy"
                  )}
                </td>

                <td>{url.clicks}</td>

                <td>
                  <span
                    className={
                      url.clicks > 0
                        ? "status-active"
                        : "status-inactive"
                    }
                  >
                    {url.clicks > 0
                      ? "Active"
                      : "Inactive"}
                  </span>
                </td>

                <td>
                  <button
                    onClick={() =>
                      handleDelete(url._id)
                    }
                    style={{
                      background: "#dc2626",
                      color: "#fff",
                      border: "none",
                      padding: "6px 12px",
                      borderRadius: "6px",
                      cursor: "pointer",
                      fontSize: "13px",
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="6"
                style={{
                  textAlign: "center",
                  padding: "20px",
                }}
              >
                No URLs found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default URLTable;