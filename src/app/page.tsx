import Link from "next/link";
import { auth, signIn, signOut } from "@/lib/auth";

export default async function Home() {
  const session = await auth();

  return (
    <main className="min-h-screen p-10">
      <div className="mx-auto max-w-3xl space-y-6">
        <h1 className="text-3xl font-semibold">Shinsekai Cup</h1>

        {!session ? (
          <form
            action={async () => {
              "use server";
              await signIn("discord");
            }}
          >
            <button className="rounded bg-black px-4 py-2 text-white">
              Se connecter avec Discord
            </button>
          </form>
        ) : (
          <div className="space-y-3">
            <div className="rounded border p-4">
              <div className="text-sm text-gray-600">Connecté en tant que</div>
              <div className="font-medium">{session.user?.name ?? "Utilisateur"}</div>
              <div className="text-sm text-gray-600">Role: {(session as any).role}</div>
            </div>

            <div className="flex gap-3">
              <Link className="rounded border px-4 py-2" href="/tournois">
                Voir les tournois
              </Link>

              <form
                action={async () => {
                  "use server";
                  await signOut();
                }}
              >
                <button className="rounded border px-4 py-2">Se déconnecter</button>
              </form>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
