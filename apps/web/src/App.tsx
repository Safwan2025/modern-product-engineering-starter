import { FormEvent, useState } from "react";

type Status = "idle" | "loading" | "success" | "error";
const apiUrl = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

export function App() {
  const [status, setStatus] = useState<Status>("idle");
  const [result, setResult] = useState<{
    ready: boolean;
    missingChecks: string[];
  } | null>(null);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setResult(null);
    const data = new FormData(event.currentTarget);
    try {
      const response = await fetch(`${apiUrl}/v1/reviews`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer demo-local-token",
        },
        body: JSON.stringify({
          name: String(data.get("name")),
          checks: {
            testsPassing: data.has("tests"),
            rollbackDocumented: data.has("rollback"),
            ownerAssigned: data.has("owner"),
          },
        }),
      });
      if (!response.ok) throw new Error(`API returned ${response.status}`);
      setResult(await response.json());
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }
  return (
    <main>
      <p className="eyebrow">Product engineering starter</p>
      <h1>Release readiness</h1>
      <p>One small vertical slice, with every state visible.</p>
      <form onSubmit={submit}>
        <label>
          Release name
          <input
            name="name"
            minLength={3}
            required
            defaultValue="Synthetic checkout release"
          />
        </label>
        <fieldset>
          <legend>Required checks</legend>
          <label>
            <input type="checkbox" name="tests" /> Tests passing
          </label>
          <label>
            <input type="checkbox" name="rollback" /> Rollback documented
          </label>
          <label>
            <input type="checkbox" name="owner" /> Owner assigned
          </label>
        </fieldset>
        <button disabled={status === "loading"}>
          {status === "loading" ? "Reviewing…" : "Review release"}
        </button>
      </form>
      <section aria-live="polite">
        {status === "error" && (
          <p className="error">
            The API could not complete the review. Check the local service and
            try again.
          </p>
        )}
        {status === "success" && result && (
          <div className={result.ready ? "success" : "warning"}>
            <strong>
              {result.ready ? "Ready to release" : "Not ready yet"}
            </strong>
            {!result.ready && <p>Missing: {result.missingChecks.join(", ")}</p>}
          </div>
        )}
      </section>
    </main>
  );
}
