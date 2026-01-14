export const metadata = { title: "Smart Issue Board" };
export default function RootLayout({ children }) {
  return (
    <html><body className="p-6 bg-gray-100">{children}</body></html>
  );
}