import { IoIosArrowRoundBack } from "react-icons/io";
const Navbar = ({ onViewChange, showBack }) => {
  return (

    <nav className="navbar">
        {showBack && (
        <div
          className="backbtn"
          onClick={() => onViewChange("home")}
          title="Go Back"
        >
          <IoIosArrowRoundBack size={35} />
        </div>
      )}
      <h2>ContactSystem</h2>
    </nav>
  );
};

export default Navbar;
