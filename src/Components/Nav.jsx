import { Link } from "react-router-dom";

function Nav() {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="./Users/ronaldo">Ronaldo</Link>
      <Link to="./Users/messi">Messi</Link>
      <Link to="./Users/br4gg">David Bragg</Link>
    </nav>
  );
}

export default Nav;
