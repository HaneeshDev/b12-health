// app/layout.jsx
import "./globals.css";
import NavBar from "./components/NavBar";

export const metadata = { title: "Health Tracker" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <NavBar />
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
