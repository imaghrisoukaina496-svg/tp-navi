import logo from '../assets/logo.png';

function LogoSite() {
  return (
    <div className="logo-box">
      <img src={logo} alt="Logo du site" className="logo-image" />
    </div>
  );
}

export default LogoSite;