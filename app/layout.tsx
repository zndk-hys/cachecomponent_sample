import { Suspense } from "react";
import "./globals.css";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  'use cache';

  console.log('rendering layout');

  return (
    <html lang="en">
      <body>
        I'm layout
        <Suspense>
          {children}
        </Suspense>
      </body>
    </html>
  );
}
