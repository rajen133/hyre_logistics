import { PropsWithChildren, useState } from "react";
import { Sentry } from "services/monitoring/sentry";

const ERROR_FALLBACK_PREVIEW_PARAM = "todo_error_fallback";

type FrontendErrorFallbackProps = {
  componentStack?: string;
  error?: unknown;
  eventId?: string;
  resetError?: () => void;
};

function shouldPreviewErrorFallback() {
  if (typeof window === "undefined") return false;
  return new URLSearchParams(window.location.search).has(ERROR_FALLBACK_PREVIEW_PARAM);
}

function getCurrentUrl() {
  if (typeof window === "undefined") return "Unavailable";
  return window.location.href;
}

function getErrorTitle(error: unknown) {
  if (error instanceof Error) return error.name || "Error";
  if (typeof error === "string") return "Error";
  return "Unknown error";
}

function getErrorMessage(error: unknown) {
  if (error instanceof Error) return error.message;
  if (typeof error === "string") return error;
  return "No error message was provided.";
}

function getErrorDetailsText({
  componentStack,
  currentUrl,
  error,
  eventId,
}: FrontendErrorFallbackProps & { currentUrl: string }) {
  return [
    `Current URL: ${currentUrl}`,
    `Error: ${getErrorTitle(error)}`,
    `Message: ${getErrorMessage(error)}`,
    eventId ? `Sentry event ID: ${eventId}` : "",
    componentStack ? `Component stack:\n${componentStack}` : "",
  ]
    .filter(Boolean)
    .join("\n\n");
}

function FrontendErrorFallback({
  componentStack,
  error,
  eventId,
  resetError,
}: FrontendErrorFallbackProps) {
  const [hasCopied, setHasCopied] = useState(false);
  const currentUrl = getCurrentUrl();
  const errorDetailsText = getErrorDetailsText({
    componentStack,
    currentUrl,
    error,
    eventId,
  });

  function handleCopyDetails() {
    if (!navigator.clipboard) return;

    void navigator.clipboard.writeText(errorDetailsText).then(() => {
      setHasCopied(true);
      window.setTimeout(() => setHasCopied(false), 1800);
    });
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-ash-50 px-4 py-12">
      <section className="w-full max-w-xl rounded-lg border border-ash-200 bg-bgPrimary p-8 text-center shadow-sm">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#FEF2F2] text-[#DC2626]">
          <span className="text-3xl font-semibold leading-none">!</span>
        </div>
        <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-[#DC2626]">
          Something went wrong
        </p>
        <h1 className="mb-3 text-2xl font-semibold text-[#0F172A]">We hit an unexpected issue.</h1>
        <p className="mx-auto mb-6 max-w-sm text-sm leading-6 text-[#475569]">
          Please refresh the page and try again. If the problem continues, contact support with what
          you were doing before this appeared.
        </p>
        <details className="group mb-5 text-left">
          <summary className="inline-flex cursor-pointer list-none items-center text-xs font-medium text-ash-500 transition hover:text-[#475569] focus:outline-none focus:ring-2 focus:ring-ash-200">
            Show advanced details
          </summary>
          <div className="mt-3 space-y-4 rounded-md border border-ash-200 bg-ash-50 p-4">
            <div className="flex justify-end">
              <button
                className="rounded px-2 py-1 text-xs font-medium text-ash-500 transition hover:bg-bgPrimary hover:text-[#334155] focus:outline-none focus:ring-2 focus:ring-ash-300"
                type="button"
                onClick={handleCopyDetails}
              >
                {hasCopied ? "Copied" : "Copy details"}
              </button>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-ash-500">
                Current URL
              </p>
              <p className="mt-1 break-all text-sm text-[#334155]">{currentUrl}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-ash-500">Error</p>
              <p className="mt-1 break-words text-sm font-medium text-[#0F172A]">
                {getErrorTitle(error)}
              </p>
              <p className="mt-1 break-words text-sm text-[#334155]">{getErrorMessage(error)}</p>
            </div>
            {eventId ? (
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-ash-500">
                  Sentry event ID
                </p>
                <p className="mt-1 break-all text-sm text-[#334155]">{eventId}</p>
              </div>
            ) : null}
            {componentStack ? (
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-ash-500">
                  Component stack
                </p>
                <pre className="mt-2 max-h-48 overflow-auto whitespace-pre-wrap rounded bg-bgPrimary p-3 text-xs leading-5 text-[#334155]">
                  {componentStack}
                </pre>
              </div>
            ) : null}
          </div>
        </details>
        <div className="flex flex-col items-center justify-center gap-3">
          <button
            className="inline-flex h-10 min-w-[144px] items-center justify-center rounded-md bg-primary px-5 text-sm font-medium text-[#FFFFFF] transition hover:bg-[#1F2937] focus:outline-none focus:ring-2 focus:ring-[#94A3B8] focus:ring-offset-2"
            type="button"
            onClick={() => window.location.reload()}
          >
            Refresh page
          </button>
          {resetError ? (
            <button
              className="text-xs font-medium text-ash-500 transition hover:text-[#475569] focus:outline-none focus:ring-2 focus:ring-ash-200"
              type="button"
              onClick={resetError}
            >
              Try again
            </button>
          ) : null}
        </div>
      </section>
    </main>
  );
}

export default function SentryErrorBoundary({ children }: PropsWithChildren) {
  // TODO: Remove this preview hook after reviewing the fallback UI.
  if (shouldPreviewErrorFallback()) {
    return <FrontendErrorFallback error={new Error("TODO preview error fallback")} />;
  }

  return (
    <Sentry.ErrorBoundary
      fallback={({ componentStack, error, eventId, resetError }) => (
        <FrontendErrorFallback
          componentStack={componentStack}
          error={error}
          eventId={eventId}
          resetError={resetError}
        />
      )}
      showDialog={false}
    >
      {children}
    </Sentry.ErrorBoundary>
  );
}
