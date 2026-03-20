import "./ProductSidebar.css";
import LinkWithIcon from "../Navbar/LinkWithIcon";
import useData from "../../hooks/useData";
import config from "../../config.json";

const ProductSidebar = () => {
  
const {data :category,error} = useData("/category")
  return (
    <aside className="products_sidebar">
      <h3>Category</h3>

      <div className="category_links">
        {error && <em className="form_error">{error}</em>}
        {category && category.map((category) => (
          <LinkWithIcon
            key={category._id}
            title={category.name}
            link={`/products?category=${category.name}`}
            emoji={`${config.backendURL}/category/${category.image}`}
            sidebar={true}
          />
        ))}
      </div>
    </aside>
  );
};

export default ProductSidebar;
