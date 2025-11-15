import './Home.css';

function Home() {
  return (
    <main className="home">
      <h1 className="home__title">Welcome to SoftStack</h1>
      <p className="home__subtitle">Your place to read, write, and share full-stack insights.</p>

      <div className="home__actions">
        <a className="btn btn--outline" href="/login">Login</a>
        <a className="btn btn--outline" href="/register">Register</a>
      </div>
    </main>
  );
}

export default Home;