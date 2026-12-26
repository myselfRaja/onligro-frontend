import "./globals.css";

export const metadata = {
  title: "Onligro - Salon Management Software",
  description: "Salon Management Software",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        style={{
          background: "linear-gradient(135deg, #4A148C 0%, #3A0F70 50%, #1A1A1A 100%)",
          minHeight: "100vh",
          margin: 0,
          padding: 0,
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        {children}
      </body>
    </html>
  );
}