// unlike layout, template re-mounts on every navigation, which is what
// re-triggers the fade-in animation on each page change
export default function Template({ children }) {
  return <div className="page">{children}</div>;
}
