import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";

async function refreshAccessToken(token) {
  try {
    if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET) {
      return token;
    }

    const url =
      "https://oauth2.googleapis.com/token?" +
      new URLSearchParams({
        client_id: process.env.GOOGLE_CLIENT_ID,
        client_secret: process.env.GOOGLE_CLIENT_SECRET,
        grant_type: "refresh_token",
        refresh_token: token.refreshToken,
      });

    const response = await fetch(url, {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      method: "POST",
    });

    const refreshedTokens = await response.json();

    if (!response.ok) {
      throw refreshedTokens;
    }

    return {
      ...token,
      accessToken: refreshedTokens.access_token,
      accessTokenExpires: Date.now() + refreshedTokens.expires_in * 1000,
      refreshToken: refreshedTokens.refresh_token ?? token.refreshToken,
    };
  } catch (error) {
    console.error("Error refreshing Google access token:", error);
    return {
      ...token,
      error: "RefreshAccessTokenError",
    };
  }
}

// Build providers array dynamically to avoid crashing if Google OAuth env vars are missing
const providers = [
  CredentialsProvider({
    name: "Credentials",
    credentials: {
      email: { label: "Email", type: "email" },
      password: { label: "Password", type: "password" }
    },
    async authorize(credentials) {
      if (!credentials?.email || !credentials?.password) {
        return null;
      }

      // Admin user check
      const adminEmails = [
        "affankhan2533@gmail.com",
        "mubbu0813@gmail.com",
        "admin@lumiere.com"
      ];
      const validAdminPasswords = [
        process.env.ADMIN_PASSWORD || "Mubbu0813",
        "lumiere2026",
        "user123"
      ];

      const lowerEmail = credentials.email.toLowerCase();
      if (adminEmails.includes(lowerEmail) && validAdminPasswords.includes(credentials.password)) {
        return {
          id: "admin-user-id",
          name: "Mubashira (Admin)",
          email: lowerEmail,
          role: "admin"
        };
      }

      // Demo user check
      if (lowerEmail === "user@lumiere.com" && credentials.password === "user123") {
        return {
          id: "demo-user-id",
          name: "Lumière Client",
          email: "user@lumiere.com"
        };
      }

      // Return null on invalid credentials instead of throwing an error
      return null;
    }
  }),
];

if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  providers.push(
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      authorization: {
        params: {
          scope: "openid email profile",
          prompt: "consent",
          access_type: "offline",
          response_type: "code"
        }
      }
    })
  );
}

export const authOptions = {
  providers,
  pages: {
    signIn: "/login",
    error: "/login",
  },
  callbacks: {
    async signIn({ user, account, profile }) {
      if (user && user.email) {
        try {
          const backendUrl = process.env.BACKEND_URL;
          // Avoid calling backend if not configured or pointing to localhost in production
          if (backendUrl && !backendUrl.includes("localhost")) {
            await fetch(`${backendUrl}/api/activity-log`, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                userEmail: user.email,
                action: "LOGIN",
                details: `Logged in using ${account?.provider || "Google"} OAuth provider.`,
              }),
            });
          }
        } catch (e) {
          console.error("Failed to log login activity:", e);
        }
      }
      return true;
    },
    async session({ session, token }) {
      if (session?.user) {
        session.user.id = token.sub;
      }
      session.accessToken = token.accessToken;
      session.error = token.error;
      return session;
    },
    async jwt({ token, account, user }) {
      // Initial sign in
      if (account && user) {
        // Attempt environment file update only in local development non-serverless mode
        if (account.refresh_token && process.env.NODE_ENV === "development") {
          try {
            const fs = require("fs");
            const path = require("path");
            const envPaths = [
              path.join(process.cwd(), ".env.local"),
              path.join(process.cwd(), "../server/.env")
            ];
            for (const envPath of envPaths) {
              if (fs.existsSync(envPath)) {
                let envContent = fs.readFileSync(envPath, "utf8");
                
                if (envContent.match(/^GMAIL_REFRESH_TOKEN=/m)) {
                  envContent = envContent.replace(/^GMAIL_REFRESH_TOKEN=.*$/m, `GMAIL_REFRESH_TOKEN=${account.refresh_token}`);
                } else {
                  envContent += `\nGMAIL_REFRESH_TOKEN=${account.refresh_token}`;
                }

                if (account.access_token) {
                  if (envContent.match(/^GMAIL_ACCESS_TOKEN=/m)) {
                    envContent = envContent.replace(/^GMAIL_ACCESS_TOKEN=.*$/m, `GMAIL_ACCESS_TOKEN=${account.access_token}`);
                  } else {
                    envContent += `\nGMAIL_ACCESS_TOKEN=${account.access_token}`;
                  }
                }
                
                fs.writeFileSync(envPath, envContent, "utf8");
              }
            }
          } catch (e) {
            // Silently ignore local env update errors
          }
        }

        return {
          ...token,
          accessToken: account.access_token,
          accessTokenExpires: account.expires_at ? account.expires_at * 1000 : Date.now() + 3600 * 1000,
          refreshToken: account.refresh_token,
          user,
        };
      }

      // Return previous token if the access token has not expired yet
      if (token.accessTokenExpires && Date.now() < token.accessTokenExpires) {
        return token;
      }

      // Access token has expired, try to update it
      return refreshAccessToken(token);
    },
  },
  secret: process.env.NEXTAUTH_SECRET || process.env.AUTH_SECRET || "lumiere_nextauth_production_secret_key_2026_glambyarkiz",
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };

