import Link from "next/link";
import { IconBarbell, IconUser } from "@tabler/icons-react";

export function TopNav() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background">
      <div className="flex h-14 items-center justify-between px-4">
        <Link href="/" className="flex items-center">
          <IconBarbell className="h-6 w-6" />
        </Link>

        <Link href="/" className="flex items-center">
          <IconUser className="h-6 w-6" />
        </Link>
      </div>
    </header>
  );
}
