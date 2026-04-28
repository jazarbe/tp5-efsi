import './Loader.css';

const Loader = ({ loading }) => {
  return (
    <div className={`loader ${!loading ? 'hidden' : ''}`}>
      <span className="loader-text">Loading</span>
      <span className="load" />
    </div>
  );
}

export default Loader;