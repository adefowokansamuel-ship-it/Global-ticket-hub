import type { Metadata } from "next";
import { ClerkProvider, SignedIn, SignedOut, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import "./globals.css";

export const metadata: Metadata = {
  title: "Global Ticket Hub",
  description: "Your Gateway to Every Experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body>
          <header>
            <a href="/" className="logo">GLOBAL TICKET HUB</a>
            <nav>
              <a href="/">Home</a>
              <a href="/#events">Events</a>
              <SignedOut>
                <SignInButton mode="modal">
                  <button>Log In</button>
                </SignInButton>
                <SignUpButton mode="modal">
                  <button>Register</button>
                </SignUpButton>
              </SignedOut>
              <SignedIn>
                <UserButton />
              </SignedIn>
            </nav>
          </header>
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
