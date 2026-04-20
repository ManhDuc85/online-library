import {getServerSession} from '@/lib/serverAuth';
import {AuthProvider} from '@/providers/AuthProvider';
import './globals.css';


export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getServerSession();
  return (
    <html lang="en">
      <body>
        <AuthProvider initialSession={session}>
          {children}
        </AuthProvider>
      </body>
    </html>
  )
}
