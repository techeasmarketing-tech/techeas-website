import { lazy, Suspense, useEffect, useState } from "react";

const HeroScene = lazy(() => import("./HeroScene"));

export function ClientScene({ className = "" }: { className?: string }) {
  const [ok, setOk] = useState(false);
  useEffect(() => setOk(true), []);
  return (
    <div className={className} aria-hidden>
      {ok && <Suspense fallback={null}><HeroScene /></Suspense>}
    </div>
  );
}
