import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";

export const DataContext = createContext(null);

export const DataProvider = ({ children }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false); // ✅ NEW

  // ✅ Fetch all products
  const fetchAllProducts = async () => {
    try {
      setLoading(true); // 🔄 start loader
      const res = await axios.get("https://dummyjson.com/products");
      setData(res.data.products);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false); // ✅ stop loader
    }
  };

  // ✅ Call API once
  useEffect(() => {
    fetchAllProducts();
  }, []);

  const getUniqueCategory = (data, property) => {
    let newVal = data.map((curElem) => curElem[property]);
    return ["All", ...new Set(newVal)];
  };

  const categoryOnlyData = getUniqueCategory(data, "category");
  const brandOnlyData = getUniqueCategory(data, "brand");

  return (
    <DataContext.Provider
      value={{
        data,
        loading, // ✅ pass loading
        fetchAllProducts,
        categoryOnlyData,
        brandOnlyData,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const getData = () => useContext(DataContext);
