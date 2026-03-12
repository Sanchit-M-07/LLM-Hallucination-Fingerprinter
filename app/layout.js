import '../styles/globals.css';

export const metadata = {
  title: 'LLM Hallucination Fingerprinter',
  description: 'Adversarial probing system to detect and map hallucination signatures across large language models.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="grain" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
