import "./globals.css";

export const metadata = { 
  title: "Portfolio Lens | Wedding, Portrait, and Commercial Photography",
  description: "Portfolio Lens offers stunning wedding, portrait, and commercial photography services. Explore our gallery, packages, and book your session today!",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}