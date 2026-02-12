import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import Link from "next/link";

export default async function ScanStatusPage({
  params,
}: {
  params: { id: string };
}) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const scan = await prisma.scan.findFirst({
    where: { id: params.id, userId: user.userId },
    include: {
      mentions: {
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!scan) redirect("/dashboard");

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <h1 className="text-xl font-bold text-brand-700">CleanSlate</h1>
          <Link
            href="/dashboard"
            className="text-sm text-gray-500 hover:text-gray-900"
          >
            Back to Dashboard
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-8">
        <div className="flex items-center gap-4">
          <h2 className="text-2xl font-bold text-gray-900">
            Scan: &quot;{scan.query}&quot;
          </h2>
          <span
            className={`rounded-full px-3 py-1 text-sm font-medium ${
              scan.status === "COMPLETED"
                ? "bg-green-100 text-green-700"
                : scan.status === "RUNNING"
                  ? "bg-blue-100 text-blue-700"
                  : scan.status === "FAILED"
                    ? "bg-red-100 text-red-700"
                    : "bg-gray-100 text-gray-700"
            }`}
          >
            {scan.status}
          </span>
        </div>

        <p className="mt-2 text-gray-600">
          Found {scan.mentions.length} mention{scan.mentions.length !== 1 ? "s" : ""}
        </p>

        <div className="mt-6 space-y-3">
          {scan.mentions.map((mention) => (
            <div
              key={mention.id}
              className="rounded-xl border border-gray-200 bg-white p-4"
            >
              <h4 className="truncate font-medium">
                {mention.title || mention.url}
              </h4>
              {mention.snippet && (
                <p className="mt-1 line-clamp-2 text-sm text-gray-500">
                  {mention.snippet}
                </p>
              )}
              <a
                href={mention.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 block truncate text-xs text-brand-600 hover:underline"
              >
                {mention.url}
              </a>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
