function Footer() {
  return (
    <footer className="bg-dark text-light py-3 mb-0">
      <h1 className="text-center">
        &copy; {new Date().getFullYear()}&nbsp;
        <span style={{ color: '#fff' }}>All rights reserved.</span>
      </h1>
    </footer>
  );
}

export default Footer;
