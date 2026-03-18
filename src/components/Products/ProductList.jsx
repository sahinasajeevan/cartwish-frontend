import React, { useEffect, useState } from "react";
import "./ProductList.css";
import ProductCard from "./ProductCard";
import apiClient from "../../utils/api-client";
import useData from "../../hooks/useData";
import ProductCardSkeleton from "./ProductCardSkeleton";
import { useSearchParams } from "react-router-dom";
import Pagination from "../Common/Pagination";

const ProductList = () => {
  const [page, setPage] = useState(1);

  const [sortBy, setsortBy] = useState("");
  const [sortedProducts, setsortedProducts] = useState([])
  const [search, setSearch] = useSearchParams();
  const category = search.get("category");
  //we get searchdata from our url
  const searchQuery = search.get("search");

  const { data, error, isLoading } = useData(
    "/products",
    {
      params: { search: searchQuery, category: category, page: page },
    },
    [searchQuery, category, page]
  );
 
  useEffect(() => {
    setPage(1);
  }, [searchQuery, category]);
  const skeletons = [1, 2, 3, 4, 5, 6, 7, 8];

  const handlePageChange = (page) => {
    const currentParams = Object.fromEntries([...search]);

    setSearch({ ...currentParams, page: parseInt(currentParams.page) + 1 });
  };

  useEffect(() => {
    const handleScroll = () => {
      const { scrollTop, clientHeight, scrollHeight } =
        document.documentElement;
      if (
        scrollTop + clientHeight >= scrollHeight - 1 &&
        !isLoading &&
        data &&
        page < data.totalPages
      ) {
        setPage((prev) => prev + 1);
      }
    };
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [data, isLoading]);

useEffect(()=>{

     if(data && data.products )
     {
      const products = [...data.products]

      if(sortBy === "price desc")
      {
       setsortedProducts(products.sort((a,b)=>b.price - a.price));
      }
      else if(sortBy ==="price asc")
      {
         setsortedProducts(products.sort((a,b)=>a.price - b.price));
      }
      else if(sortBy === "rate desc")
      {
       setsortedProducts(products.sort((a,b)=>b.reviews.rate - a.reviews.rate));
      }
        else if(sortBy === "rate asc")
      {
       setsortedProducts(products.sort((a,b)=>a.reviews.rate - b.reviews.rate));
      }
      else{
        setsortedProducts(products)
      }
     }
},[sortBy,data])



  return (
    <section className="product_list_section">
      <header className="align_center products_list_header">
        <h2>Products</h2>
        <select name="sort" id="" className="products_sorting" onChange={(e)=>setsortBy(e.target.value)}>
       
          <option value="">Relevance</option>
          <option value="price desc">Price HIGH to LOW</option>
          <option value="price asc">Price LOW to HIGH</option>
          <option value="rate desc">Rate HIGH to LOW</option>
          <option value="rate asc">Rate LOW to HIGH</option>
        </select>
      </header>
      <div className="align_center products_list">
        {error && <em className="form_error">{error}</em>}
        {data?.products &&
          sortedProducts.map((product) => (
            <ProductCard
              key={product._id}
              id={product._id}
              image={product.images[0]}
              price={product.price}
              title={product.title}
              rating={product.reviews.rate}
              ratingCounts={product.reviews.counts}
              stock={product.stock}
            />
          ))}
        {isLoading && skeletons.map((n) => <ProductCardSkeleton key={n} />)}
      </div>
      {/* {data && <Pagination
        totalPosts={data?.totalProducts}
        postsPerPage={8}
        onClick={handlePageChange}
        currentPage={page}
      />} */}
    </section>
  );
};

export default ProductList;
