import QRCode from "react-qr-code";

const QRCard = ({
  url,
  clicks,
  date,
}) => {
  const qrId = `qr-${btoa(url)
    .replace(/=/g, "")
    .replace(/\+/g, "")
    .replace(/\//g, "")}`;

  const downloadQR = () => {
    const svg =
      document.getElementById(qrId);

    if (!svg) return;

    const svgData =
      new XMLSerializer().serializeToString(
        svg
      );

    const canvas =
      document.createElement("canvas");

    const ctx =
      canvas.getContext("2d");

    const img =
      new Image();

    img.onload = () => {
      canvas.width = 256;
      canvas.height = 256;

      ctx.drawImage(
        img,
        0,
        0
      );

      const pngFile =
        canvas.toDataURL(
          "image/png"
        );

      const downloadLink =
        document.createElement("a");

      downloadLink.download =
        "linkpulse-qr.png";

      downloadLink.href =
        pngFile;

      downloadLink.click();
    };

    img.src =
      "data:image/svg+xml;base64," +
      btoa(svgData);
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(
        url
      );

      alert("Link copied!");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="qr-card">
      <div
        style={{
          background: "#fff",
          padding: "16px",
          borderRadius: "12px",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <QRCode
          id={qrId}
          value={url}
          size={150}
        />
      </div>

      <h4
        style={{
          wordBreak: "break-all",
        }}
      >
        {url}
      </h4>

      <p>Created on {date}</p>

      <p>{clicks} Clicks</p>

      <div
        style={{
          display: "flex",
          gap: "10px",
          marginTop: "10px",
        }}
      >
        <button
          className="download-btn"
          onClick={downloadQR}
        >
          Download QR
        </button>

        <button
          className="download-btn"
          onClick={copyLink}
        >
          Copy Link
        </button>
      </div>
    </div>
  );
};

export default QRCard;