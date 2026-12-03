import "./globals.css";

export const metadata = {
  title: "FD Calculator",
  description: "Estimates how much your fixed deposit investment will grow over time.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[#efe7dc] text-[#4a3728] antialiased">{children}</body>
    </html>
  );
}
