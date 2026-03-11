import "./globals.css";

export const metadata = {
  title: "Mushee Agent Cloud",
  description: "Multi-agent AI orchestration demo for decentralized inference infrastructure.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
