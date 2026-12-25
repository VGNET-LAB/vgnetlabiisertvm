import { createServer } from "node:http";
import { createBrotliCompress, createGzip, constants as zlibConstants } from "node:zlib";
import next from "next";

const dev = process.env.NODE_ENV !== "production";
const hostname = process.env.HOSTNAME || "0.0.0.0";
const port = Number.parseInt(process.env.PORT || "3000", 10);

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

const COMPRESSIBLE_TYPES =
  /^(text\/|application\/(javascript|json|xml|xhtml\+xml|rss\+xml|atom\+xml)|image\/svg\+xml)/i;

await app.prepare();

createServer((req, res) => {
  const acceptEncoding = String(req.headers["accept-encoding"] || "");
  const supportsBrotli = /\bbr\b/i.test(acceptEncoding);
  const supportsGzip = /\bgzip\b/i.test(acceptEncoding);

  if (!supportsBrotli && !supportsGzip) {
    handle(req, res);
    return;
  }

  const originalWriteHead = res.writeHead.bind(res);
  const originalWrite = res.write.bind(res);
  const originalEnd = res.end.bind(res);

  let compressor = null;
  let decided = false;

  const initCompression = () => {
    if (decided) return;
    decided = true;

    const alreadyEncoded = res.getHeader("content-encoding");
    const contentType = String(res.getHeader("content-type") || "");

    if (alreadyEncoded || !COMPRESSIBLE_TYPES.test(contentType)) {
      return;
    }

    res.removeHeader("content-length");
    res.setHeader("Vary", "Accept-Encoding");

    if (supportsBrotli) {
      res.setHeader("Content-Encoding", "br");
      compressor = createBrotliCompress({
        params: {
          [zlibConstants.BROTLI_PARAM_QUALITY]: 5,
        },
      });
    } else if (supportsGzip) {
      res.setHeader("Content-Encoding", "gzip");
      compressor = createGzip({ level: 6 });
    }

    if (compressor) {
      compressor.on("data", (chunk) => originalWrite(chunk));
      compressor.on("end", () => originalEnd());
      compressor.on("error", () => originalEnd());
    }
  };

  res.writeHead = (statusCode, statusMessage, headers) => {
    if (typeof statusMessage === "object" && statusMessage !== null) {
      for (const [k, v] of Object.entries(statusMessage)) {
        res.setHeader(k, v);
      }
      statusMessage = undefined;
    } else if (headers && typeof headers === "object") {
      for (const [k, v] of Object.entries(headers)) {
        res.setHeader(k, v);
      }
    }
    initCompression();
    return statusMessage
      ? originalWriteHead(statusCode, statusMessage)
      : originalWriteHead(statusCode);
  };

  res.write = (chunk, encoding, cb) => {
    initCompression();
    if (compressor) {
      return compressor.write(chunk, encoding, cb);
    }
    return originalWrite(chunk, encoding, cb);
  };

  res.end = (chunk, encoding, cb) => {
    initCompression();
    if (compressor) {
      if (chunk) {
        compressor.write(chunk, encoding);
      }
      compressor.end(cb);
      return res;
    }
    return originalEnd(chunk, encoding, cb);
  };

  handle(req, res);
}).listen(port, hostname, () => {
  console.log(`> VGNet Lab server ready on http://${hostname}:${port} (Brotli enabled)`);
});
