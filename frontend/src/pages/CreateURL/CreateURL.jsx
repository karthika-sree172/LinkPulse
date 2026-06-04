import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PageHeader from "../../components/PageHeader/PageHeader";
import { createShortUrl } from "../../services/urlService";

const CreateURL = () => {
  const navigate = useNavigate();

  const [originalUrl, setOriginalUrl] =
    useState("");

  const [generatedUrl, setGeneratedUrl] =
    useState("");

  const [shortCode, setShortCode] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [copied, setCopied] =
    useState(false);

  const handleCreateUrl = async () => {
    try {
      setLoading(true);
      setError("");

      const data =
        await createShortUrl({
          originalUrl,
        });

      const code =
        data.url.shortCode;

      const shortUrl =
  `${import.meta.env.VITE_BACKEND_URL}/${code}`;
  
      setGeneratedUrl(shortUrl);
      setShortCode(code);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          "Failed to create URL"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!generatedUrl) return;

    await navigator.clipboard.writeText(
      generatedUrl
    );

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  const handleQRCode = () => {
    if (!generatedUrl) return;

    navigate("/qr-center");
  };

  const handleAnalytics = () => {
    if (!shortCode) return;

    navigate(
      `/analytics?code=${shortCode}`
    );
  };

  return (
    <div>
      <PageHeader
        title="Create New Short Link"
        subtitle="Paste your long URL and create a short, trackable link in seconds."
      />

      <div className="create-url-grid">
        {/* Left Card */}
        <div className="create-card">
          <label>Long URL</label>

          <input
            type="text"
            placeholder="https://www.example.com"
            value={originalUrl}
            onChange={(e) =>
              setOriginalUrl(
                e.target.value
              )
            }
          />

          {error && (
            <p
              style={{
                color: "#dc2626",
                marginTop: "10px",
              }}
            >
              {error}
            </p>
          )}

          <button
            className="generate-btn"
            onClick={handleCreateUrl}
            disabled={loading}
          >
            {loading
              ? "Generating..."
              : "Generate Short Link"}
          </button>
        </div>

        {/* Right Card */}
        <div className="result-card">
          <div className="success-icon">
            ✓
          </div>

          <h3>
            Your short link is ready!
          </h3>

          <div className="generated-link">
            {generatedUrl ? (
              <a
                href={generatedUrl}
                target="_blank"
                rel="noreferrer"
              >
                {generatedUrl}
              </a>
            ) : (
              "Generate a link to see it here"
            )}
          </div>

          <div className="result-actions">
            <button
              onClick={handleCopy}
              disabled={!generatedUrl}
            >
              {copied
                ? "Copied!"
                : "Copy"}
            </button>

            <button
              onClick={handleQRCode}
              disabled={!generatedUrl}
            >
              QR Code
            </button>

            <button
              onClick={handleAnalytics}
              disabled={!generatedUrl}
            >
              Analytics
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateURL;