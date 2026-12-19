// Styles for the free tools load only on /tools pages, so the rest of the site keeps its CSS size.
import "./tools.css";

export default function ToolsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
