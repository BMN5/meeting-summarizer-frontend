// import React, { useState } from "react";
// import axios from "axios";

// export default function AudioUploader() {
//   const [file, setFile] = useState(null);
//   const [audioId, setAudioId] = useState(null);
//   const [transcript, setTranscript] = useState("");
//   const [summary, setSummary] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [darkMode, setDarkMode] = useState(false);

//   const backendURL = "http://localhost:8080/api/audio";

//   // Upload audio file
//   const handleUpload = async () => {
//     if (!file) return alert("Please select an audio file first.");
//     setLoading(true);

//     try {
//       const formData = new FormData();
//       formData.append("file", file);

//       const response = await axios.post(`${backendURL}/upload`, formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });

//       setAudioId(response.data.id);
//       setTranscript("");
//       setSummary("");
//       alert("File uploaded successfully!");
//     } catch (error) {
//       console.error("Upload error:", error.response || error.message);
//       alert("Failed to upload file. Try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Transcribe uploaded audio
//   const handleTranscribe = async () => {
//     if (!audioId) return alert("Please upload a file first.");
//     setLoading(true);

//     try {
//       const response = await axios.post(`${backendURL}/${audioId}/transcribe`);
//       setTranscript(response.data.transcript || "Transcription completed!");
//       alert("Transcription completed!");
//     } catch (error) {
//       console.error("Transcription error:", error.response || error.message);
//       alert("Failed to transcribe audio.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Summarize transcript
//   const handleSummarize = async () => {
//     if (!audioId) return alert("Please upload a file first.");
//     if (!transcript) return alert("Please transcribe the audio first.");
//     setLoading(true);

//     try {
//       const response = await axios.post(`${backendURL}/${audioId}/summarize`);
//       setSummary(response.data.summary || "No summary generated.");
//       alert("Summary generated!");
//     } catch (error) {
//       console.error("Summarization error:", error.response || error.message);
//       alert("Failed to generate summary.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Theme colors
//   const theme = {
//     light: {
//       background: "linear-gradient(135deg, #dfe9f3 0%, #ffffff 100%)",
//       text: "#222",
//       cardBg: "#fff",
//       border: "#ddd",
//       buttonBg: "#4a90e2",
//       buttonText: "#fff",
//       textareaBg: "#f9f9f9",
//     },
//     dark: {
//       background: "linear-gradient(135deg, #1f1f1f 0%, #2c2c2c 100%)",
//       text: "#f5f5f5",
//       cardBg: "#2a2a2a",
//       border: "#444",
//       buttonBg: "#6a5acd",
//       buttonText: "#fff",
//       textareaBg: "#333",
//     },
//   };

//   const currentTheme = darkMode ? theme.dark : theme.light;

//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         background: currentTheme.background,
//         color: currentTheme.text,
//         transition: "all 0.3s ease",
//         padding: "20px",
//       }}
//     >
//       {/* Dark Mode Toggle */}
//       <div style={{ textAlign: "right", marginBottom: "10px" }}>
//         <button
//           onClick={() => setDarkMode(!darkMode)}
//           style={{
//             padding: "8px 16px",
//             background: currentTheme.buttonBg,
//             color: currentTheme.buttonText,
//             border: "none",
//             borderRadius: "20px",
//             cursor: "pointer",
//           }}
//         >
//           {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
//         </button>
//       </div>

//       <div
//         style={{
//           maxWidth: "650px",
//           margin: "40px auto",
//           padding: "25px",
//           borderRadius: "12px",
//           background: currentTheme.cardBg,
//           border: `1px solid ${currentTheme.border}`,
//           boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
//           transition: "all 0.3s ease",
//         }}
//       >
//         <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
//           Meeting Audio Summarizer
//         </h2>

//         <div style={{ marginBottom: "20px", textAlign: "center" }}>
//           <input
//             type="file"
//             accept="audio/*"
//             onChange={(e) => setFile(e.target.files[0])}
//             disabled={loading}
//             style={{
//               padding: "10px",
//               border: `1px solid ${currentTheme.border}`,
//               borderRadius: "6px",
//               background: currentTheme.textareaBg,
//               color: currentTheme.text,
//             }}
//           />
//         </div>

//         <div
//           style={{
//             display: "flex",
//             justifyContent: "space-between",
//             marginBottom: "20px",
//           }}
//         >
//           <button
//             onClick={handleUpload}
//             disabled={loading || !file}
//             style={{
//               flex: 1,
//               margin: "0 5px",
//               padding: "12px",
//               background: currentTheme.buttonBg,
//               color: currentTheme.buttonText,
//               border: "none",
//               borderRadius: "8px",
//               cursor: "pointer",
//             }}
//           >
//             {loading ? "Uploading..." : "Upload"}
//           </button>

//           <button
//             onClick={handleTranscribe}
//             disabled={loading || !audioId}
//             style={{
//               flex: 1,
//               margin: "0 5px",
//               padding: "12px",
//               background: currentTheme.buttonBg,
//               color: currentTheme.buttonText,
//               border: "none",
//               borderRadius: "8px",
//               cursor: "pointer",
//             }}
//           >
//             {loading ? "Transcribing..." : "Transcribe"}
//           </button>

//           <button
//             onClick={handleSummarize}
//             disabled={loading || !audioId || !transcript}
//             style={{
//               flex: 1,
//               margin: "0 5px",
//               padding: "12px",
//               background: currentTheme.buttonBg,
//               color: currentTheme.buttonText,
//               border: "none",
//               borderRadius: "8px",
//               cursor: "pointer",
//             }}
//           >
//             {loading ? "Summarizing..." : "Summarize"}
//           </button>
//         </div>

//         {transcript && (
//           <div style={{ marginBottom: "20px" }}>
//             <h3>Transcript</h3>
//             <textarea
//               value={transcript}
//               readOnly
//               rows={6}
//               style={{
//                 width: "100%",
//                 padding: "12px",
//                 borderRadius: "8px",
//                 border: `1px solid ${currentTheme.border}`,
//                 background: currentTheme.textareaBg,
//                 color: currentTheme.text,
//               }}
//             />
//           </div>
//         )}

//         {summary && (
//           <div>
//             <h3>Summary & Action Items</h3>
//             <textarea
//               value={summary}
//               readOnly
//               rows={6}
//               style={{
//                 width: "100%",
//                 padding: "12px",
//                 borderRadius: "8px",
//                 border: `1px solid ${currentTheme.border}`,
//                 background: currentTheme.textareaBg,
//                 color: currentTheme.text,
//               }}
//             />
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }
import React, { useState } from "react";
import axios from "axios";

export default function AudioUploader() {
  const [file, setFile] = useState(null);
  const [audioId, setAudioId] = useState(null);
  const [transcript, setTranscript] = useState("");
  const [summary, setSummary] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const [loadingUpload, setLoadingUpload] = useState(false);
  const [loadingTranscribe, setLoadingTranscribe] = useState(false);
  const [loadingSummarize, setLoadingSummarize] = useState(false);

  const [statusMessage, setStatusMessage] = useState("");

  // Modal visibility state
  const [showIntro, setShowIntro] = useState(true);

  const backendURL = "http://localhost:8080/api/audio";

  // Upload handler
  const handleUpload = async () => {
    if (!file) return;
    setLoadingUpload(true);
    setStatusMessage("Uploading audio...");
    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await axios.post(`${backendURL}/upload`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setAudioId(response.data.id);
      setTranscript("");
      setSummary("");
      setStatusMessage("Audio uploaded successfully!");
    } catch (error) {
      console.error("Upload error:", error.response || error.message);
      setStatusMessage("Upload failed. Try again.");
    } finally {
      setLoadingUpload(false);
    }
  };

  // Transcribe handler
  const handleTranscribe = async () => {
    if (!audioId) return;
    setLoadingTranscribe(true);
    setStatusMessage("Transcribing audio...");
    try {
      const response = await axios.post(`${backendURL}/${audioId}/transcribe`);
      setTranscript(response.data.transcript || "Transcription completed!");
      setStatusMessage("Transcription completed!");
    } catch (error) {
      console.error("Transcription error:", error.response || error.message);
      setStatusMessage("Transcription failed.");
    } finally {
      setLoadingTranscribe(false);
    }
  };

  // Summarize handler
  const handleSummarize = async () => {
    if (!audioId || !transcript) return;
    setLoadingSummarize(true);
    setStatusMessage("Generating summary...");
    try {
      const response = await axios.post(`${backendURL}/${audioId}/summarize`);
      setSummary(response.data.summary || "No summary generated.");
      setStatusMessage("Summary generated!");
    } catch (error) {
      console.error("Summarization error:", error.response || error.message);
      setStatusMessage("Summarization failed.");
    } finally {
      setLoadingSummarize(false);
    }
  };

  // Theme
  const theme = {
    light: {
      bg: "#f0f4f8",
      text: "#1f2937",
      card: "#ffffff",
      border: "#e5e7eb",
      button: "#3b82f6",
      buttonHover: "#2563eb",
      buttonText: "#ffffff",
      textarea: "#f9fafb",
      shadow: "rgba(0,0,0,0.1)",
      accent: "#10b981",
    },
    dark: {
      bg: "#111827",
      text: "#e5e7eb",
      card: "#1f2937",
      border: "#4b5563",
      button: "#7c3aed",
      buttonHover: "#6d28d9",
      buttonText: "#ffffff",
      textarea: "#374151",
      shadow: "rgba(0,0,0,0.4)",
      accent: "#34d399",
    },
  };

  const t = darkMode ? theme.dark : theme.light;

  // ...rest of imports and state code same

// Main return
return (
  <div
    style={{
      minHeight: "100vh",
      background: t.bg,
      color: t.text,
      fontFamily: "'Inter', sans-serif",
      padding: "2rem",
      transition: "all 0.3s",
    }}
  >
    {/* Dark Mode Toggle */}
    <div style={{ textAlign: "right", marginBottom: "1.5rem" }}>
      <button
        onClick={() => setDarkMode(!darkMode)}
        style={{
          padding: "0.5rem 1.25rem",
          background: t.button,
          color: t.buttonText,
          border: "none",
          borderRadius: "9999px",
          cursor: "pointer",
          fontSize: "0.875rem",
          fontWeight: 500,
          boxShadow: `0 2px 8px ${t.shadow}`,
          transition: "all 0.2s",
        }}
      >
        {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>
    </div>

    {/* Intro Modal */}
    {showIntro && (
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: "rgba(0,0,0,0.6)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 1000,
        }}
      >
        <div
          style={{
            width: "80%",
            maxWidth: "600px",
            background: t.card,
            padding: "2rem",
            borderRadius: "1rem",
            boxShadow: `0 8px 24px ${t.shadow}`,
            position: "relative",
          }}
        >
          <h2 style={{ textAlign: "center", marginBottom: "1rem" }}>
            Welcome to Meeting Audio Summarizer
          </h2>
          <p style={{ lineHeight: 1.6 }}>
            This app allows you to upload meeting audio, transcribe it, and generate a summary with action items.
          </p>
          <p style={{ lineHeight: 1.6 }}>
            <strong>Supported audio types:</strong> MP3, WAV, M4A, and other common formats.
          </p>
          <p style={{ lineHeight: 1.6 }}>
            Steps:
            <ol style={{ marginLeft: "1.25rem" }}>
              <li>Upload your audio file.</li>
              <li>Transcribe the audio to get a text transcript.</li>
              <li>Generate a summary with key points and action items.</li>
            </ol>
          </p>
          <button
            onClick={() => setShowIntro(false)}
            style={{
              position: "absolute",
              top: "1rem",
              right: "1rem",
              background: t.accent,
              color: "#fff",
              border: "none",
              borderRadius: "0.5rem",
              padding: "0.5rem 0.75rem",
              cursor: "pointer",
            }}
          >
            ✖ Close
          </button>
        </div>
      </div>
    )}

    {/* Main Card */}
    <div
      style={{
        width: "85%",
        maxWidth: "1000px",
        margin: "0 auto",
        padding: "2rem",
        borderRadius: "1rem",
        background: t.card,
        border: `1px solid ${t.border}`,
        boxShadow: `0 8px 24px ${t.shadow}`,
        transition: "all 0.3s",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "1.5rem", fontSize: "1.875rem" }}>
        Meeting Audio Summarizer
      </h2>

      {/* File Input */}
      <div style={{ marginBottom: "1.5rem", textAlign: "center" }}>
        <label
          style={{
            display: "inline-block",
            padding: "0.75rem 1rem",
            borderRadius: "0.5rem",
            background: t.button,
            color: t.buttonText,
            cursor: "pointer",
            boxShadow: `0 2px 6px ${t.shadow}`,
            transition: "all 0.2s",
          }}
        >
          {file ? file.name : "Choose Audio File"}
          <input
            type="file"
            accept="audio/*"
            onChange={(e) => setFile(e.target.files[0])}
            style={{ display: "none" }}
          />
        </label>
      </div>

      {/* Action Buttons */}
      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1.5rem" }}>
        <button
          onClick={handleUpload}
          disabled={!file || loadingUpload}
          style={{
            flex: 1,
            padding: "0.75rem",
            borderRadius: "0.5rem",
            border: "none",
            background: t.button,
            color: t.buttonText,
            cursor: "pointer",
            transition: "all 0.2s",
            boxShadow: `0 2px 6px ${t.shadow}`,
          }}
          onMouseOver={(e) => (e.target.style.background = t.buttonHover)}
          onMouseOut={(e) => (e.target.style.background = t.button)}
        >
          {loadingUpload ? "Uploading..." : "Upload"}
        </button>

        <button
          onClick={handleTranscribe}
          disabled={!audioId || loadingTranscribe}
          style={{
            flex: 1,
            padding: "0.75rem",
            borderRadius: "0.5rem",
            border: "none",
            background: t.button,
            color: t.buttonText,
            cursor: "pointer",
            transition: "all 0.2s",
            boxShadow: `0 2px 6px ${t.shadow}`,
          }}
          onMouseOver={(e) => (e.target.style.background = t.buttonHover)}
          onMouseOut={(e) => (e.target.style.background = t.button)}
        >
          {loadingTranscribe ? "Transcribing..." : "Transcribe"}
        </button>

        <button
          onClick={handleSummarize}
          disabled={!audioId || !transcript || loadingSummarize}
          style={{
            flex: 1,
            padding: "0.75rem",
            borderRadius: "0.5rem",
            border: "none",
            background: t.button,
            color: t.buttonText,
            cursor: "pointer",
            transition: "all 0.2s",
            boxShadow: `0 2px 6px ${t.shadow}`,
          }}
          onMouseOver={(e) => (e.target.style.background = t.buttonHover)}
          onMouseOut={(e) => (e.target.style.background = t.button)}
        >
          {loadingSummarize ? "Summarizing..." : "Summarize"}
        </button>
      </div>

      {/* Status Message */}
      {statusMessage && <p style={{ marginBottom: "1rem", color: t.accent, textAlign: "center" }}>{statusMessage}</p>}

      {/* Transcript */}
      {transcript && (
        <div style={{ marginBottom: "1rem" }}>
          <h3 style={{ marginBottom: "0.5rem" }}>Transcript</h3>
          <textarea
            value={transcript}
            readOnly
            rows={6}
            style={{
              width: "100%",
              padding: "0.75rem",
              borderRadius: "0.5rem",
              border: `1px solid ${t.border}`,
              background: t.textarea,
              color: t.text,
              fontSize: "0.875rem",
              resize: "none",
            }}
          />
        </div>
      )}

      {/* Summary */}
      {summary && (
        <div>
          <h3 style={{ marginBottom: "0.5rem" }}>Summary & Action Items</h3>
          <textarea
            value={summary}
            readOnly
            rows={6}
            style={{
              width: "100%",
              padding: "0.75rem",
              borderRadius: "0.5rem",
              border: `1px solid ${t.border}`,
              background: t.textarea,
              color: t.text,
              fontSize: "0.875rem",
              resize: "none",
            }}
          />
        </div>
      )}
    </div>
  </div>
);

}


