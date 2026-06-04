import { useEffect, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { getUserUrls } from "../../services/urlService";

function QRCenter() {
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUrls();
  }, []);

  const fetchUrls = async () => {
    try {
      const response = await getUserUrls();
      setUrls(response.urls || []);
    } catch (error) {
      console.error("Fetch URL Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const copyLink = async (link) => {
    try {
      await navigator.clipboard.writeText(link);
      alert("Link copied successfully!");
    } catch (error) {
      console.error(error);
    }
  };

  const downloadQR = (shortCode) => {
    const canvas = document.getElementById(`qr-${shortCode}`);

    if (!canvas) return;

    const pngUrl = canvas.toDataURL("image/png");

    const downloadLink = document.createElement("a");

    downloadLink.href = pngUrl;
    downloadLink.download = `${shortCode}-qr.png`;

    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  };

  const downloadAllQRs = () => {
    urls.forEach((url, index) => {
      setTimeout(() => {
        downloadQR(url.shortCode);
      }, index * 300);
    });
  };

  if (loading) {
    return (
      <div className="p-4">
        <h3>Loading QR Codes...</h3>
      </div>
    );
  }

  return (
    <div className="p-4">
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "24px",
        }}
      >
        <div>
          <h2
            style={{
              marginBottom: "4px",
              fontWeight: "700",
            }}
          >
            QR Center
          </h2>

          <p
            style={{
              color: "#6b7280",
              margin: 0,
            }}
          >
            View and download QR codes for your short links.
          </p>
        </div>

        <button
          onClick={downloadAllQRs}
          style={{
            background: "#43A047",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            padding: "10px 16px",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          Download All
        </button>
      </div>

      {/* Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fill,minmax(420px,1fr))",
          gap: "20px",
        }}
      >
        {urls.map((url) => {
          const shortLink =
  `${import.meta.env.VITE_BACKEND_URL}/${url.shortCode}`;

          return (
            <div
              key={url._id}
              style={{
                background: "#fff",
                border: "1px solid #e5e7eb",
                borderRadius: "14px",
                padding: "16px",
                display: "flex",
                gap: "18px",
                alignItems: "center",
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
              }}
            >
              <QRCodeCanvas
                id={`qr-${url.shortCode}`}
                value={shortLink}
                size={95}
              />

              <div style={{ flex: 1 }}>
                <h6
                  style={{
                    marginBottom: "8px",
                    fontWeight: "600",
                    wordBreak: "break-all",
                  }}
                >
                  {shortLink}
                </h6>

                <p
                  style={{
                    marginBottom: "4px",
                    color: "#6b7280",
                    fontSize: "13px",
                  }}
                >
                  Created on{" "}
                  {url.createdAt
                    ? new Date(
                        url.createdAt
                      ).toLocaleDateString()
                    : "N/A"}
                </p>

                <p
                  style={{
                    marginBottom: "14px",
                    color: "#6b7280",
                    fontSize: "13px",
                  }}
                >
                  {url.clicks || 0} Clicks
                </p>

                <div
                  style={{
                    display: "flex",
                    gap: "10px",
                  }}
                >
                  <button
                    onClick={() =>
                      downloadQR(url.shortCode)
                    }
                    style={{
                      background: "#f0fdf4",
                      color: "#43A047",
                      border: "1px solid #d1fae5",
                      borderRadius: "8px",
                      padding: "8px 14px",
                      cursor: "pointer",
                      fontWeight: "500",
                    }}
                  >
                    Download
                  </button>

                  <button
                    onClick={() =>
                      copyLink(shortLink)
                    }
                    style={{
                      background: "#fff",
                      border: "1px solid #d1d5db",
                      borderRadius: "8px",
                      padding: "8px 14px",
                      cursor: "pointer",
                      fontWeight: "500",
                    }}
                  >
                    Copy
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default QRCenter;