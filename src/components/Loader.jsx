import logo from "../assets/logo.png";

function Loader() {
  return (
    <div className="loader">
      <img
        src={logo}
        alt="logo"
        className="loader-logo"
      />
    </div>
  );
}

export default Loader;