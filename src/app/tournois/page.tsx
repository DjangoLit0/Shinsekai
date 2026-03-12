import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function TournamentsPage() {
  const tournaments = await prisma.tournament.findMany({
    orderBy: { createdAt: "desc" },
    take: 50,
  });

  return (
    <main className="min-h-screen p-10">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Tournois</h1>
          <Link href="/admin/tournois/new" className="rounded border px-4 py-2">
            + Nouveau tournoi
          </Link>
        </div>

        <div className="divide-y rounded border">
          {tournaments.length === 0 ? (
            <div className="p-4 text-gray-600">Aucun tournoi pour le moment.</div>
          ) : (
            tournaments.map((t) => (
              <Link
                key={t.id}
                href={`/tournois/${t.id}`}
                className="block p-4 hover:bg-gray-50"
              >
                <div className="font-medium">{t.name}</div>
                <div className="text-sm text-gray-600">Status: {t.status}</div>
              </Link>
            ))
          )}
        </div>
      </div>
    </main>
  );
}
