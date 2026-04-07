import dollarImg from '../../assets/dollar_1.png';
import logoImg from '../../assets/logo.png';

const Navbar = ({coin}) => {
  return (
      <div className="navbar bg-base-100 mt-12.5 mb-6">
        <div className="flex-1">
          <img src={logoImg} alt="Logo"></img>
        </div>
        <div className="flex items-center gap-12">
          <ul className="flex text-[#131313]/70 gap-12">
            <li><a>Home</a></li>
            <li><a>Fixture</a></li>
            <li><a>Team</a></li>
            <li><a>Schedules</a></li>
          </ul>
          <button className="btn btn-ghost">
            <span>{coin}</span>coin <img src={dollarImg} alt="Dollar"></img>
          </button>
        </div>
      </div>
  );
};

export default Navbar;
