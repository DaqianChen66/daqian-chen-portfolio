import './globals.css';

export const metadata = {
  title: 'Daqian Chen | Economics & Data Science',
  description: 'Academic portfolio of Daqian Chen, MS in Economics (Data Science Concentration) at Northeastern University.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
