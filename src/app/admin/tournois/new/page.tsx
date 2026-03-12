import { auth } from "@/lib/auth";

export default async function NewTournamentPage() {
  const session = await auth();
  const role = (session as any)?.role;

  if (!session || role !== "ADMIN") {
    return (
      <main className="min-h-screen p-10">
        <div className="mx-auto max-w-xl">Accès refusé.</div>
      </main>
    );
  }

  return (
    <main className="min-h-screen p-10">
      <div className="mx-auto max-w-xl space-y-4">
        <h1 className="text-2xl font-semibold">Nouveau tournoi</h1>
        <p className="text-sm text-gray-600">
          (Formulaire à venir) — pour l’instant, crée un tournoi via la DB.
        </p>
      </div>
    </main>
  );
}
