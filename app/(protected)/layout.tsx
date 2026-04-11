import { Spinner } from "@/components/ui/spinner";
import { getUserOrRedirect } from "@/lib/auth/getUserOrRedirect";
import { Suspense } from "react";
import { TopNav } from "./TopNav";
import { BottomNav } from "./BottomNav";

async function AuthGuard({ children }: { children: React.ReactNode }) {
  await getUserOrRedirect();
  return <div className="flex flex-col">{children}</div>;
}

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="w-full flex flex-row justify-center items-center py-20 gap-4 text-muted-foreground">
          <Spinner /> Loading...
        </div>
      }
    >
      <AuthGuard>
        <TopNav />
        <section className="pb-20 w-full">{children}</section>
        <BottomNav />
      </AuthGuard>
    </Suspense>
  );
}
