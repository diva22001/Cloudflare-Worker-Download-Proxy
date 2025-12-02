export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Jika user buka root "/" → tampilkan halaman HTML
    if (!url.searchParams.has("url")) {
      return new Response(renderHTML(), {
        headers: { "Content-Type": "text/html; charset=UTF-8" }
      });
    }

    // ================ PROXY LOGIC ================
    try {
      const targetUrl = url.searchParams.get("url");
      const customHeaders = url.searchParams.get("headers");

      if (!targetUrl) {
        return new Response("Parameter 'url' wajib ada.", { status: 400 });
      }

      let parsedHeaders = {};

      if (customHeaders) {
        try {
          parsedHeaders = JSON.parse(customHeaders);
        } catch (err) {
          return new Response("Format 'headers' harus JSON valid.", { status: 400 });
        }
      }

      let forwardHeaders = new Headers();

      for (const [key, value] of Object.entries(parsedHeaders)) {
        forwardHeaders.set(key, value);
      }

      forwardHeaders.set("User-Agent", parsedHeaders["User-Agent"] || "Mozilla/5.0");

      const response = await fetch(targetUrl, {
        method: "GET",
        headers: forwardHeaders,
      });

      return new Response(response.body, {
        status: response.status,
        headers: {
          "Content-Type": response.headers.get("Content-Type") || "application/octet-stream",
          "Content-Disposition": response.headers.get("Content-Disposition") || "",
          "Accept-Ranges": "bytes",
          "Content-Length": response.headers.get("Content-Length") || "",
        },
      });

    } catch (e) {
      return new Response("Proxy Error: " + e.message, { status: 500 });
    }
  }
};

// ================ RESPONSIVE HTML PAGE ================
function renderHTML() {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Download Proxy</title>
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<style>
  body {
    font-family: Arial, sans-serif;
    background: #f0f2f5;
    padding: 20px;
  }
  .container {
    max-width: 600px;
    margin: auto;
    background: white;
    padding: 20px;
    border-radius: 12px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  }
  h2 {
    text-align: center;
    margin-bottom: 20px;
  }
  label {
    font-weight: bold;
    display: block;
    margin-bottom: 6px;
  }
  input, textarea {
    width: 100%;
    padding: 10px;
    border-radius: 8px;
    border: 1px solid #ccc;
    margin-bottom: 15px;
    font-size: 15px;
  }
  button {
    width: 100%;
    padding: 12px;
    font-size: 16px;
    background: #0077ff;
    border: none;
    color: white;
    border-radius: 8px;
    cursor: pointer;
  }
  button:hover {
    background: #005fcc;
  }
  .tip {
    font-size: 13px;
    color: #555;
  }
</style>

</head>
<body>
  <div class="container">
    <h2>Proxy Download Generator</h2>

    <label>Target File URL</label>
    <input id="urlInput" placeholder="https://example.com/video.mp4">

    <label>Headers (JSON)</label>
    <textarea id="headersInput" rows="5" placeholder='{"Referer": "https://site.com", "Origin": "https://site.com"}'></textarea>

    <button onclick="generateLink()">Generate Proxy Link</button>

    <p class="tip">Link hasil akan muncul di bawah, lalu klik untuk mulai download.</p>

    <input id="output" readonly placeholder="Proxy URL akan muncul di sini">
  </div>

<script>
  function generateLink() {
    const url = document.getElementById("urlInput").value.trim();
    const headers = document.getElementById("headersInput").value.trim();

    if (!url) {
      alert("URL tidak boleh kosong!");
      return;
    }

    let encodedUrl = encodeURIComponent(url);
    let encodedHeaders = headers ? encodeURIComponent(headers) : "";

    let finalUrl = location.origin + "/?url=" + encodedUrl;
    if (encodedHeaders) finalUrl += "&headers=" + encodedHeaders;

    document.getElementById("output").value = finalUrl;
  }
</script>

</body>
</html>
`;
}
