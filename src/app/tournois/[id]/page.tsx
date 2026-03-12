import { prisma } from "@/lib/prisma";

export default async function TournamentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const tournament = await prisma.tournament.findUnique({
    where: { id },
    include: {
      registrations: { include: { user: true } },
    },
  });

  if (!tournament) {
    return (
      <main className="min-h-screen p-10">
        <div className="mx-auto max-w-4xl">Tournoi introuvable.</div>
      </main>
    );
  }

  return (
    <main className="min-h-screen p-10">
      <div className="mx-auto max-w-4xl space-y-6">
        <div>
          <h1 className="text-2xl font-semibold">{tournament.name}</h1>
          <div className="text-sm text-gray-600">Status: {tournament.status}</div>
        </div>

        <div className="rounded border p-4">
          <div className="font-medium">Inscrits ({tournament.registrations.length})</div>
          <ul className="mt-2 list-disc pl-5 text-sm">
            {tournament.registrations.map((r) => (
              <li key={r.id}>{r.user.username}</li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}
