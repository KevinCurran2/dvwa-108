import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { ScanForm } from "@/components/ScanForm";
import { MentionList } from "@/components/MentionList";
import { StatsCards } from "@/components/StatsCards";

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const [mentions, scans, removalRequests] = await Promise.all([
    prisma.mention.findMany({
      where: { userId: user.userId },
      orderBy: { createdAt: "desc" },
      take: 50,
    }),
    prisma.scan.findMany({
      where: { userId: user.userId },
      orderBy: { createdAt: "desc" },
      take: 10,
    }),
    prisma.removalRequest.findMany({
      where: { userId: user.userId },
    }),
  ]);

  const stats = {
    totalMentions: mentions.length,
    activeMentions: mentions.filter((m) => m.status === "ACTIVE").length,
    pendingRemovals: removalRequests.filter((r) => r.status !== "COMPLETED").length,
    completedRemovals: removalRequests.filter((r) => r.status === "COMPLETED").length,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <h1 className="text-xl font-bold text-brand-700">CleanSlate</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">{user.email}</span>
            <a
              href="/api/auth/logout"
              className="text-sm text-gray-500 hover:text-gray-900"
            >
              Log out
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-8">
        <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>

        <StatsCards stats={stats} />

        <section className="mt-8">
          <h3 className="text-lg font-semibold text-gray-900">New Scan</h3>
          <ScanForm />
        </section>

        <section className="mt-8">
          <h3 className="text-lg font-semibold text-gray-900">
            Your Mentions ({mentions.length})
          </h3>
          <MentionList mentions={mentions} />
        </section>
      </main>
    </div>
  );
}
