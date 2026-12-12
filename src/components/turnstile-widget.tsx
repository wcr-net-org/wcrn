import { useEffect, useRef, useState } from "react";

type Widget = {
  render: (element: HTMLElement, options: Record<string, unknown>) => string;
  remove: (id: string) => void;
};
const getWidget = () => (window as Window & { turnstile?: Widget }).turnstile;
let loader: Promise<Widget> | undefined;
function loadWidget(): Promise<Widget> {
  const existing = getWidget();
  if (existing) return Promise.resolve(existing);
  if (!loader)
    loader = new Promise<Widget>((resolve, reject) => {
      const script = document.createElement("script");
      const fail = () => {
        clearTimeout(timer);
        script.remove();
        reject(new Error("Verification unavailable"));
      };
      const timer = window.setTimeout(fail, 15000);
      script.src =
        "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.onload = () => {
        clearTimeout(timer);
        const widget = getWidget();
        if (widget) resolve(widget);
        else fail();
      };
      script.onerror = fail;
      document.head.appendChild(script);
    }).catch((error) => {
      loader = undefined;
      throw error;
    });
  return loader;
}
export function TurnstileWidget({
  siteKey,
  action,
  onToken,
  reset,
}: {
  siteKey: string;
  action: string;
  onToken: (token: string) => void;
  reset: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let active = true;
    let widgetId: string | undefined;
    let api: Widget | undefined;
    onToken("");
    setError(false);
    loadWidget()
      .then((widget) => {
        if (!active || !ref.current) return;
        api = widget;
        widgetId = widget.render(ref.current, {
          sitekey: siteKey,
          action,
          theme: "light",
          size: "flexible",
          "response-field": false,
          callback: (token: string) => {
            if (active) {
              setError(false);
              onToken(token);
            }
          },
          "expired-callback": () => {
            if (active) {
              onToken("");
              setError(true);
            }
          },
          "error-callback": () => {
            if (active) {
              onToken("");
              setError(true);
            }
          },
        });
      })
      .catch(() => {
        if (active) setError(true);
      });
    return () => {
      active = false;
      if (api && widgetId !== undefined) api.remove(widgetId);
    };
  }, [siteKey, action, reset, attempt, onToken]);
  return (
    <div className="min-w-0">
      <div ref={ref} />
      {error && (
        <p className="mt-2 text-sm text-muted-foreground" role="alert">
          Verification expired or could not load.{" "}
          <button
            type="button"
            className="underline"
            onClick={() => setAttempt((n) => n + 1)}
          >
            Try again
          </button>
        </p>
      )}
    </div>
  );
}
