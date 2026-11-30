// What the Help dialog says. Plain, and as hedged as the rest of the lab (rule 2): what was measured, what is simulated, what is UNVERIFIED.
export const HELP_SECTIONS = [
  {
    heading: "What this lab is",
    body: "An SE demo of Pushed Authorization Requests (RFC 9126) and intent binding, against a mock authorization server that runs inside this lab's own process. A client pushes its authorization request — carrying the intent: action, amount, currency, resource — to /as/par, gets a one-time 60-second request_uri, and the browser can only open /as/authorize with client_id and request_uri. No tenant, no credentials, no outbound network. Every address is a reserved .invalid name and every token is issued by the mock with a throwaway key."
  },
  {
    heading: "Measured vs UNVERIFIED",
    body: [
      "SIMULATED (all of it): the authorization server, the tokens, the consent step and the resource server are the mock. What the mock DOES really compute is the intent rule: a valid push answers 201 with a one-time request_uri, the server resolves and burns it, and the token carries the bound intent as authorization_details plus an intent claim. Every refusal is the mock's real rule firing.",
      "UNVERIFIED: how any real Ping product implements PAR or intent binding. This lab demonstrates the RFC behaviour and the intent-binding idea; it makes no claim about a specific product's implementation, and nothing here was measured on a tenant."
    ]
  },
  {
    heading: "How to use the page",
    body: [
      "Five tabs: Request, Server, Token, Diagram, Raw.",
      "Request is the hand-driven path: 'Build the request' lets you pick a Client and edit redirect_uri, scope and friends (edit redirect_uri to see the refusal), then push and walk the flow step by step. The scenario picker runs the tamper stories — edited amount, swapped resource, replayed request_uri, wrong client, missing intent, inline parameters when PAR is required — plus one contrast story where the same attack succeeds against legacy-web, a client that is not required to use PAR.",
      "Server shows the mock AS state; Token decodes the issued token; Diagram is the movable-box sequence view (Simulate, Reset, speed); Raw is the full trace with the raw request and response text. The header menu has mode, vertical, Present (P), Talk track, Help, version and Reset — Reset clears pushed requests, codes and spent tokens."
    ]
  },
  {
    heading: "Mock vs Real honesty",
    body: "The mode badge in the header is honest about which side you are on, and this lab is mock only: the mode control's own tooltip says it ships its own in-process mock authorization server and has no real side. The MOCK modal says it when the page opens: Mock only, no tenant, no outbound network."
  },
  {
    heading: "Credentials (all meaningless)",
    body: "The mock clients are agent-app and partner-app (PAR required) and legacy-web (PAR not required); their secrets are mock-secret-<client> and mean nothing outside this process. You can also drive everything with curl — the mock endpoints (POST /as/par, GET /as/authorize, POST /as/token, POST /rs/execute, GET /as/jwks) are live for hand-driven use, and postman/ has a generated collection."
  }
];
