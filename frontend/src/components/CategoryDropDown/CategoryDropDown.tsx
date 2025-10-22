import { useAppSelector } from "@/store/hook";
import { CategorysType, CategoryType } from "@/interfaces/category";
import "./CategoryDropDown.css";
import React from "react";
import { useCategory } from "@/states/categories";

const CategoryDropdownMenu = () => {
  const categoryStore = useAppSelector(
    (store) => store.storefront.getCategory.data
  ) as CategorysType;

  const updateCategory = useCategory((state) => state.updateCategory);

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    updateCategory(event.target.value);
  };

  return (
    <select className="category-dropdown-menu" onChange={handleChange}>
      <option value="All">All</option>
      {categoryStore?.data?.length > 0 &&
        categoryStore.data.map((v: CategoryType, index) => (
          <option value={v.slug} key={index}>
            {v.name}
          </option>
        ))}
    </select>
  );
};

export default CategoryDropdownMenu;
