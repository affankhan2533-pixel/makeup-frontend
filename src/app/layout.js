import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AuthProvider from "@/components/AuthProvider";
import ScrollProgress, { ScrollToTop } from "@/components/ScrollProgress";
import ActivityLogger from "@/components/ActivityLogger";
import AIChatbot from "@/components/AIChatbot";
import "./globals.css";

export const metadata = {
  title: "Premium Makeup & Beauty Services | Luxury Beauty",
  description: "Professional makeup services for every special occasion. Enhancing beauty and creating confidence with luxury makeup.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400..700;1,400..700&family=Poppins:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased flex flex-col min-h-screen">
        <AuthProvider>
          <ActivityLogger />
          <ScrollProgress />
          <Navbar />
          <main className="flex-grow pt-[80px]">{children}</main>
          <Footer />
          <ScrollToTop />
          <AIChatbot />
        </AuthProvider>
      </body>
    </html>
  );
}
