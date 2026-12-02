import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { useAuth } from "@/store";

export const Route = createFileRoute("/")({
  ssr: false,
  component: IndexRedirect,
});

function IndexRedirect() {
  const navigate = useNavigate();
  const currentUserId = useAuth((s) => s.currentUserId);
  useEffect(() => {
    navigate({ to: currentUserId ? "/dashboard" : "/auth", replace: true });
  }, [currentUserId, navigate]);
  return (
    <div className="flex min-h-screen items-center justify-center bg-background text-muted-foreground">
      Loading HostelHub…
    </div>
  );
}
