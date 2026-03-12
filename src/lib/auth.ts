import NextAuth from "next-auth";
import Discord from "next-auth/providers/discord";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "./prisma";

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  providers: [
    Discord({
      clientId: process.env.AUTH_DISCORD_ID!,
      clientSecret: process.env.AUTH_DISCORD_SECRET!,
    }),
  ],
  session: { strategy: "database" },
  callbacks: {
    async signIn({ user, profile }) {
      // Store Discord info onto our User row (best-effort)
      if (profile && "id" in profile) {
        try {
          await prisma.user.update({
            where: { id: user.id },
            data: {
              discordId: String((profile as any).id),
              username: (profile as any).username ?? user.name ?? "",
              avatarUrl: (profile as any).avatar
                ? `https://cdn.discordapp.com/avatars/${(profile as any).id}/${(profile as any).avatar}.png`
                : null,
            },
          });
        } catch {
          // ignore
        }
      }
      return true;
    },
    async session({ session, user }) {
      (session as any).userId = user.id;
      (session as any).role = (user as any).role;
      return session;
    },
  },
});
