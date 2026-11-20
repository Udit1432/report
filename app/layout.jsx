import './globals.css';
import { AuthProvider } from '../context/AuthContext';

export const metadata = {
  title: 'Cybercrime Complaint & FIR Assistance Portal | National AI Legal Desk',
  description: 'A multilingual conversational assistant that guides cybercrime victims through information required for an official complaint and structures it into an official FIR format.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-100 text-slate-900 antialiased selection:bg-blue-600 selection:text-white">
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
