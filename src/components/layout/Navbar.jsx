function Navbar({ title, username }) {
  return (
    <nav>
      <h1>{title}</h1>
      <p>Welcome, {username}</p>
    </nav>
  );
}

export default Navbar;