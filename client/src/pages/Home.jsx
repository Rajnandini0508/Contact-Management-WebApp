const Home = ({ onAdd, onViewAll }) => {
  return (
    <div className="home">
      <h1>Store, organize, and access all your contacts</h1>
      <p>All your contacts, organized in one place</p>

      <div className="home-actions">
        <button className="btn" onClick={onAdd}>➕ Add Contact</button>
        <button className="btn" onClick={onViewAll}>📋 All Contacts</button>
      </div>

      <img
        src="/hero.png"
        alt="Contacts Illustration"
        className="hero-image"
      />
    </div>
  );
};

export default Home;
