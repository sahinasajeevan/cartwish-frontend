import "./Navbar.css";
import React, { useEffect, useState } from "react";
import rocket from "../../assets/rocket.png";
import star from "../../assets/glowing-star.png";
import idbutton from "../../assets/id-button.png";
import signupimage from "../../assets/signupimage.png";
import order from "../../assets/order.png";
import lock from "../../assets/lock.png";
import LinkWithIcon from "./LinkWithIcon";
import { Link, NavLink, useNavigate } from "react-router-dom";
import getSuggestionApi from "../../services/productServices";

const Navbar = ({ user,cartCount }) => {
  const [search, setSearch] = useState("");
  const [suggestions, setsuggestions] = useState([]);
  const [selectedItem,setSelectedItem] = useState(-1);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (search.trim() !== "") {
      navigate(`/products?search=${search.trim()}`);
    }
    setsuggestions([]);
  };

  useEffect(() => {
    if (search.trim() !== "") {
      getSuggestionApi(search)
        .then((res) => setsuggestions(res.data))
        .catch((err) => console.log(err));
    } else {
      setsuggestions([]);
    }
  }, [search]);
  const handleKeyDown = (e)=>{

    console.log("pressed key",e.key)
    if(e.key === "ArrowDown")
    {
       setSelectedItem(current=>current+1)
    }
  }

  return (
    <nav className="navbar align_center">
      <div className="align_center">
        <h1 className="navbar_heading">CartWish</h1>
        <form className="align_center navbar_form" onSubmit={handleSubmit}>
          <input
            type="text"
            className="navbar_search"
            placeholder="Search Products"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
            }}
            onKeyDown={handleKeyDown}
          />
          <button type="submit" className="search_button">
            Search
          </button>
        {suggestions.length>0 && <ul className="search_result">
          {suggestions.map((suggestion,index)=>
            <li key={suggestion._id} className="search_suggestion_link">
            <Link to={`/products?search=${suggestion.title}`}
           
            >{suggestion.title}</Link>
            </li>
          )}
          
         </ul>}


          
         
        </form>
      </div>
      <div className="align_center navbar_links">
        <LinkWithIcon title="Home" link="/" emoji={rocket} />
        <LinkWithIcon title="Products" link="/products" emoji={star} />
        {!user && (
          <>
            <LinkWithIcon title="Login" link="/login" emoji={idbutton} />
            <LinkWithIcon title="SignUp" link="/signup" emoji={signupimage} />
          </>
        )}
        {user && (
          <>
            <LinkWithIcon title="My Orders" link="/myorders" emoji={order} />
            <LinkWithIcon title="Logout" link="/logout" emoji={lock} />
            <NavLink to="/cart" className="align_center">
              Cart <p className="align_center cart_counts">{cartCount}</p>
            </NavLink>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
