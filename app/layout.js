import './globals.css';
import Layout from './components/Layout';

export const metadata = {
  title: 'Presale Landing Page',
  description: 'Presale Landing Page built with Next.js + TailwindCSS',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Layout>
          {children}
        </Layout>
      </body>
    </html>
  );
}
