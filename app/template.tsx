// A template remounts on every navigation, so each page gets one soft entrance.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page">{children}</div>;
}
