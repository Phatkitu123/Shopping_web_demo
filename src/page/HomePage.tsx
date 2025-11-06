import React, { useEffect, useState } from "react";
import Header from "../component/Header";
import api from "../config/api";
import Card from "../component/Card";
import { Input } from "antd";
import useDebounce from "../hook/useDebounce";

function HomePage() {
  const [data, setData] = useState([]);
  const [value, setValue] = useState("");
  const debounceValue = useDebounce(value, 500);
  const fetchProduct = async () => {
    //call api to fetch products
    const response = await api.get("/product");
    console.log(response.data);
    //lấy tất cả sản phẩm có trong response
    const products = response.data.result;
    setData(products);
  };
  useEffect(() => {
    fetchProduct();
  }, []);
  const handleSearch = async () => {
    console.log(debounceValue);
    //call api tìm kiếm sản phẩm
    if (debounceValue.trim() != "") {
      const { data } = await api.get(`product?keyword=${debounceValue}`);
      setData(data.result);
    }else{
      fetchProduct();
    }
  };
  useEffect(() => {
    handleSearch();
  }, [debounceValue]);
  return (
    <div>
      <Header />
      <div className="max-w-[1250px] min-h-screen mx-auto my-5">
        {/* chứa danh sách sản phẩm */}
        {/* call api lấy ra những cái sản phẩm => map ra cái card */}
        <Input.Search
          //trick để lấy giá trị của input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          // ------------------------------
          placeholder="Tìm kiếm sản phẩm"
          className="mb-5 px-4 py-5"
        />
        {data?.map((product) => (
          <Card key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default HomePage;
