/*
 * Browser reports
 * ===============
 *
 * Browsers post short reports here about problems they find on the site, and this writes one line per report
 * to Netlify's edge function logs (Netlify UI: Cloud compute > Edge functions), so problems show up instead of going
 * unnoticed. The `Reporting-Endpoints` header that points browsers here is set in
 * `lib/utils/headers/contentSecurityPolicy.js`.
 *
 * What gets reported:
 * - Content Security Policy (CSP) violations: something the policy blocked, or would block if a rule is being
 *   tried out in report-only mode first
 * - Anything else browsers send to the `default` endpoint, eg. deprecation reports (the site uses a browser
 *   feature that's going away) and intervention reports (the browser stepped in, eg. blocked something heavy)
 *
 * Browsers send them in two formats:
 * - `application/reports+json`: the Reporting API (`report-to`), a list of reports of any type
 * - `application/csp-report`: the older `report-uri` format, one CSP report
 *
 * Privacy: only what helps fix a problem is logged (the page path, what happened, and a short code sample for
 * CSP reports). No IP address or browser details, and query strings are removed from addresses. Every logged
 * value has line breaks removed and is cut short, so a made-up report can't add fake lines to the logs. The AI crawler
 * edge function (`aiAgents.js`) skips this path, as reports never come from crawlers.
 * Only POST requests reach this function (see `config` at the bottom; anything else gets the site's 404 page).
 * A POST that isn't a report is ignored, and every reply is the same empty 204, so the endpoint gives nothing away.
 */

// Reports are small. Anything bigger isn't a real report, so it isn't read.
const maxBodySize = 64 * 1024;
const maxReportsLogged = 20; // per request; the Reporting API can batch several together

/**
 * Makes a value from a report safe to log: control characters (including line breaks) become spaces, so a
 * made-up report can't add fake lines to the logs, and the value is cut to `maxLength` characters.
 */
function clean(value, maxLength = 100) {
  return String(value ?? '')
    .replace(/[\u0000-\u001f\u007f-\u009f\u2028\u2029]/g, ' ')
    .trim()
    .slice(0, maxLength);
}

/**
 * Shortens an address to its origin and path, without the query string or `#fragment`.
 * Values that aren't addresses (eg. `inline`, `eval`, `trusted-types-sink`) are returned as they are.
 */
function trimUrl(value) {
  if (!value) {
    return '';
  }

  try {
    const url = new URL(value);
    return clean(`${url.origin}${url.pathname}`);
  } catch {
    return clean(value);
  }
}

/**
 * Just the path of the page the report came from (eg. `/about`)
 */
function pagePath(value) {
  try {
    return clean(new URL(value).pathname, 200);
  } catch {
    return '(unknown page)';
  }
}

/**
 * Turns one report (either format) into a single log line, or `null` if it isn't a report
 */
function describe(report) {
  // Older CSP format (`report-uri`): `{ 'csp-report': { 'document-uri', 'effective-directive', ... } }`
  const old = report?.['csp-report'];
  if (old) {
    return describeCsp({
      page: old['document-uri'],
      directive: old['effective-directive'] || old['violated-directive'],
      blocked: old['blocked-uri'],
      sample: old['script-sample'],
      disposition: old.disposition,
    });
  }

  // Reporting API (`report-to`): `{ type, url, body: { ... } }`
  if (!report?.type || !report.body) {
    return null;
  }

  if (report.type === 'csp-violation') {
    const { documentURL, effectiveDirective, blockedURL, sample, disposition } =
      report.body;
    return describeCsp({
      page: documentURL,
      directive: effectiveDirective,
      blocked: blockedURL,
      sample,
      disposition,
    });
  }

  // Other report types (eg. `deprecation`, `intervention`): an id or reason, a message and where it happened
  const { id, featureId, reason, message, sourceFile, lineNumber } =
    report.body;
  const what = [clean(id || featureId || reason), clean(message, 160)]
    .filter(Boolean)
    .join(': ');
  const where = sourceFile
    ? ` | source: ${trimUrl(sourceFile)}:${Number.isFinite(lineNumber) ? lineNumber : '?'}`
    : '';
  return `[Browser report] ${clean(report.type, 40)} ${what || '(no details)'} | page: ${pagePath(report.url)}${where}`;
}

function describeCsp({ page, directive, blocked, sample, disposition }) {
  // `report` = only reported (report-only rules); `enforce` = actually blocked
  const mode = disposition === 'report' ? 'report-only' : 'blocked';
  const sampleText = sample ? ` | sample: ${clean(sample, 40)}` : '';
  return (
    `[CSP report] ${mode} ${clean(directive, 60)}: ${trimUrl(blocked) || '(unknown)'} ` +
    `| page: ${pagePath(page)}${sampleText}`
  );
}

/**
 * Reads the request body as text, stopping as soon as it passes `maxBodySize`. Returns `null` when it's too big.
 * Streamed, so it works the same whether or not the request says how big its body is (`Content-Length`).
 */
async function readBody(request) {
  if (!request.body) {
    return '';
  }

  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let size = 0;
  let text = '';

  for (;;) {
    const { done, value } = await reader.read();
    if (done) {
      return text + decoder.decode();
    }
    size += value.byteLength;
    if (size > maxBodySize) {
      await reader.cancel();
      return null;
    }
    text += decoder.decode(value, { stream: true });
  }
}

export default async (request) => {
  const contentType = request.headers.get('content-type') || '';
  const isReport =
    contentType.startsWith('application/reports+json') ||
    contentType.startsWith('application/csp-report');
  const contentLength = Number(request.headers.get('content-length') || 0);

  if (isReport && contentLength <= maxBodySize) {
    try {
      const text = await readBody(request);
      if (text === null) {
        // Too big to be a real report: ignored
        return new Response(null, { status: 204 });
      }
      const data = JSON.parse(text);
      const reports = (Array.isArray(data) ? data : [data]).slice(
        0,
        maxReportsLogged,
      );

      for (const report of reports) {
        const line = describe(report);
        if (line) {
          console.log(line);
        }
      }
    } catch {
      // Not valid JSON: not a real report, so it's ignored
    }
  }

  // Always the same empty reply, whatever was sent
  return new Response(null, { status: 204 });
};

// Only runs for reports posted to this one path. Every other request is untouched.
export const config = {
  path: '/browser-reports',
  method: 'POST',
};
