import { PropsWithChildren } from "react";
import { Sentry, isSentryEnabled } from "services/monitoring/sentry";

function FrontendErrorFallback() {
  return <div>Something went wrong. Please refresh and try again.</div>;
}

export default function SentryErrorBoundary({ children }: PropsWithChildren) {
  if (!isSentryEnabled()) {
    return <>{children}</>;
  }

  return (
    <Sentry.ErrorBoundary fallback={<FrontendErrorFallback />} showDialog={false}>
      {children}
    </Sentry.ErrorBoundary>
  );
}
