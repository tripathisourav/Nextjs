import { Poppins } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ['100', '600'],
  display: 'swap'
});


export const metadata = {
  title: "Travel guide website",
  description: "best travel guidance",
};

export default function RootLayout({ children }) {
  return (
    
    <html
      lang="en"
      className={`${poppins.className}  h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Nav/>
        {children}
      </body>
    </html>
  );
}
