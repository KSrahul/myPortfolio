// Wraps every page. Unlike the layout, a template is created fresh on each
// navigation, so the page's opening animation (see .page-enter in
// globals.css) plays every time you move to another page.
export default function Template({ children }: LayoutProps<"/">) {
  return <div className="page-enter">{children}</div>;
}
