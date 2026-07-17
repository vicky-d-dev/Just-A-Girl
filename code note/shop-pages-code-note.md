# Shop Pages Code Note

This note explains these three files in detail:

- `src/pages/Shop.js`
- `src/pages/ShopCategory.js`
- `src/products/ProductListing.js`

The goal is to explain what each file does, how they are connected, and what the main syntax means in beginner-friendly language.

---

## 1. Big Picture

These three files work together as a small system.

- `Shop.js` is the page for all products
- `ShopCategory.js` is the page for one category only
- `ProductListing.js` is the reusable component that displays products

So the flow is:

1. A page decides which products should be shown
2. That page sends the chosen products into `ProductListing`
3. `ProductListing` handles search, sort, pagination, and product cards

That means the pages decide the data, but `ProductListing` decides how the data is shown.

---

## 2. How The 3 Files Connect

Here is the main relationship:

- `Shop.js` gets all products from context and passes them to `ProductListing`
- `ShopCategory.js` gets all products from context, filters by category, then passes the filtered result to `ProductListing`
- `ProductListing.js` receives a `products` array and renders the interface

So:

- `Shop.js` says: show every product
- `ShopCategory.js` says: show only products in this category
- `ProductListing.js` says: okay, I will render whatever list you give me

This is called reusability.

Instead of writing display logic twice, both pages reuse one component.

---

## 3. `Shop.js`

Current file:

```js
import React, { useContext } from "react";
import ProductListing from "../products/ProductListing";
import { ProductContext } from "../products/ProductContext";

const Shop = () => {
  const { products } = useContext(ProductContext);

  return (
    <ProductListing
      products={products}
    />
  );
};

export default Shop;
```

### What this file does

This file creates the main shop page.

Its job is simple:

1. get all products
2. pass all products into `ProductListing`
3. let `ProductListing` render them

### Syntax explanation

#### `import React, { useContext } from "react";`

- `import` brings code from another file or package into this file
- `React` is the main React library
- `{ useContext }` means we are importing a named export called `useContext`

`useContext` is a React hook.

A hook is a special React function that gives a component extra ability.

In this case, `useContext` lets the component read shared data from a context.

#### `import ProductListing from "../products/ProductListing";`

This imports the reusable listing component.

The path means:

- `..` = go up one folder from `pages`
- `products` = go into the `products` folder
- `ProductListing` = import that file

#### `import { ProductContext } from "../products/ProductContext";`

This imports the context object that stores access to product data.

#### `const Shop = () => {`

This creates a function component called `Shop`.

- `const` declares a variable
- `Shop` is the variable name
- `() => {}` is an arrow function

In React, a function component is a function that returns UI.

#### `const { products } = useContext(ProductContext);`

This line has two important ideas:

1. `useContext(ProductContext)`
2. object destructuring

`useContext(ProductContext)` means:

"Read the current value stored inside `ProductContext`."

Your context value contains an object with `products`.

Object destructuring:

```js
const { products } = something;
```

means:

"Take the `products` property from this object and store it in a variable named `products`."

So after this line, `products` is available in the component.

#### `return (...)`

Every React component returns JSX.

JSX is HTML-like syntax written inside JavaScript.

#### `<ProductListing products={products} />`

This renders the `ProductListing` component.

It also passes a prop:

- prop name: `products`
- prop value: the `products` variable

So this means:

"Render `ProductListing`, and give it the full products array."

#### `export default Shop;`

This makes the component available to other files.

`default` means this is the main export of the file.

### Plain-English summary

`Shop.js` is the all-products page.

It does not handle search, sort, or pagination directly.

It just gets all products and sends them to `ProductListing`.

---

## 4. `ShopCategory.js`

Current file:

```js
import React, { useContext } from "react";
import { ProductContext } from "../products/ProductContext";
import ProductListing from "../products/ProductListing";

const ShopCategory = ({ category }) => {
  const { products } = useContext(ProductContext);
  const filteredProducts = products.filter(
    (product) => product.category === category
  );

  return (
    <ProductListing products={filteredProducts} />
  );
};

export default ShopCategory;
```

### What this file does

This file creates a page for one category only.

Its job is:

1. get all products from context
2. filter them by the given category
3. send only those matching products into `ProductListing`

### Syntax explanation

#### `const ShopCategory = ({ category }) => {`

This component receives props.

Instead of writing:

```js
const ShopCategory = (props) => {
```

and then later using:

```js
props.category
```

the code uses destructuring directly in the parameter:

```js
({ category })
```

This means:

"Take the `category` prop immediately."

So if the component is used like this:

```js
<ShopCategory category="Accessory Vault" />
```

then inside the component:

```js
category
```

will already contain `"Accessory Vault"`.

#### `const { products } = useContext(ProductContext);`

Same idea as in `Shop.js`.

This gets all products from shared context.

#### `const filteredProducts = products.filter(...)`

This is the key part of the file.

`filter()` is a JavaScript array method.

It creates a new array that keeps only items that pass a condition.

Example:

```js
[1, 2, 3, 4].filter((num) => num > 2)
```

returns:

```js
[3, 4]
```

#### `(product) => product.category === category`

This is the condition used by `filter()`.

- `product` is the current item being checked
- `product.category` is that product's category value
- `category` is the prop passed into the component
- `===` means strict equality

So this means:

"Keep this product only if its category matches the category prop exactly."

#### `const filteredProducts = ...`

This stores the new filtered array in a variable called `filteredProducts`.

The original `products` array is not replaced.

#### `<ProductListing products={filteredProducts} />`

Instead of passing all products, this page passes only the filtered ones.

So the same `ProductListing` component is reused, but with different input data.

### Plain-English summary

`ShopCategory.js` is the category-only page.

It gets every product first, then narrows the list down to one category, then sends that smaller list into `ProductListing`.

---

## 5. `ProductListing.js`

Current file:

```js
import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import ProductCard from "./ProductCard";
import "../pages/ShopCategory.css";

const ProductListing = ({
  products,
  eyebrow,
  title,
  description,
  emptyMessage = "No products available yet. Updates will be released soon, stay tuned.",
}) => {
  const itemsPerPage = 12;
  const [currentPage, setCurrentPage] = useState(1);
  const [sortOption, setSortOption] = useState("default");
  const [searchTerm, setSearchTerm] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    setCurrentPage(1);
  }, [products, sortOption, searchTerm]);

  const sortProducts = (items) => {
    switch (sortOption) {
      case "price-low":
        return [...items].sort(
          (a, b) =>
            Number(a.price.replace(/,/g, "")) -
            Number(b.price.replace(/,/g, ""))
        );
      case "price-high":
        return [...items].sort(
          (a, b) =>
            Number(b.price.replace(/,/g, "")) -
            Number(a.price.replace(/,/g, ""))
        );
      case "name":
        return [...items].sort((a, b) => a.name.localeCompare(b.name));
      default:
        return items;
    }
  };

  const normalizedSearch = searchTerm.trim().toLowerCase();
  const filteredProducts = normalizedSearch
    ? products.filter((product) =>
        `${product.name} ${product.description} ${product.category}`
          .toLowerCase()
          .includes(normalizedSearch)
      )
    : products;
  const sortedProducts = sortProducts(filteredProducts);
  const totalPages = Math.ceil(sortedProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = sortedProducts.slice(startIndex, endIndex);

  const handlePageChange = (pageNum) => {
    setCurrentPage(pageNum);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="shop-category-page">
      {(eyebrow || title || description) && (
        <div className="shop-category-hero">
          {eyebrow && <p className="shop-category-eyebrow">{eyebrow}</p>}
          {title && <h1>{title}</h1>}
          {description && <p>{description}</p>}
        </div>
      )}

      {products.length > 0 && (
        <div className="shop-category-controls">
          <div className="shop-category-controls-left">
            <div
              className={`shop-search ${isSearchOpen ? "open" : ""}`}
              onMouseEnter={() => setIsSearchOpen(true)}
              onMouseLeave={() => {
                if (!searchTerm) {
                  setIsSearchOpen(false);
                }
              }}
            >
              <button
                type="button"
                className="shop-search-toggle"
                aria-label="Open product search"
                onClick={() => setIsSearchOpen((current) => !current)}
              >
                <FontAwesomeIcon icon={faMagnifyingGlass} />
              </button>

              <input
                type="search"
                className="shop-search-input"
                placeholder="Search products"
                value={searchTerm}
                onFocus={() => setIsSearchOpen(true)}
                onBlur={() => {
                  if (!searchTerm) {
                    setIsSearchOpen(false);
                  }
                }}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <p className="item-count">
              {sortedProducts.length > 0
                ? `Showing ${startIndex + 1}-${Math.min(
                    endIndex,
                    sortedProducts.length
                  )} of ${sortedProducts.length} items`
                : "Showing 0 items"}
            </p>
          </div>

          <div className="sort-by">
            <label htmlFor="sort">Sort by:</label>
            <select
              id="sort"
              name="sort"
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
            >
              <option value="default">Default</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name">Name A-Z</option>
            </select>
          </div>
        </div>
      )}

      <div className="shop-category-products">
        {currentItems.length === 0 ? (
          <p className="no-products">
            {normalizedSearch
              ? `No products match "${searchTerm}".`
              : emptyMessage}
          </p>
        ) : (
          <>
            <div className="product-grid">
              {currentItems.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  image={product.image}
                  description={product.description}
                  price={product.price}
                  btn={product.buttonText}
                />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="pagination">
                {Array.from({ length: totalPages }, (_, index) => (
                  <button
                    key={index}
                    className={`page-btn ${
                      currentPage === index + 1 ? "active" : ""
                    }`}
                    onClick={() => handlePageChange(index + 1)}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ProductListing;
```

### What this file does

This is the shared display engine.

It receives a list of products and handles:

- optional heading
- search
- sort
- pagination
- empty messages
- product card rendering

It does not care whether the products came from `Shop.js` or `ShopCategory.js`.

It just renders whatever list it receives.

---

## 6. Understanding The Imports

### `import React, { useEffect, useState } from "react";`

- `useState` stores changing values
- `useEffect` runs code when certain values change

### `import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";`

This imports the icon component used to display Font Awesome icons in React.

### `import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";`

This imports the magnifying-glass icon used for search.

### `import ProductCard from "./ProductCard";`

This imports the component that displays one single product card.

### `import "../pages/ShopCategory.css";`

This imports the CSS styles used by the layout.

---

## 7. Props In `ProductListing`

```js
const ProductListing = ({
  products,
  eyebrow,
  title,
  description,
  emptyMessage = "No products available yet. Updates will be released soon, stay tuned.",
}) => {
```

This component receives props and immediately destructures them.

### What each prop means

- `products`: the array of products to display
- `eyebrow`: small heading text above the title
- `title`: main heading
- `description`: supporting text under the title
- `emptyMessage`: custom message when there are no products

### Default value syntax

```js
emptyMessage = "..."
```

This means:

If no `emptyMessage` prop is provided, use this default text.

---

## 8. State Variables

```js
const itemsPerPage = 12;
const [currentPage, setCurrentPage] = useState(1);
const [sortOption, setSortOption] = useState("default");
const [searchTerm, setSearchTerm] = useState("");
const [isSearchOpen, setIsSearchOpen] = useState(false);
```

### `itemsPerPage`

This is a normal constant.

It says each page should show 12 products.

### `useState`

`useState` returns an array with two things:

1. the current state value
2. a function to update it

Example:

```js
const [currentPage, setCurrentPage] = useState(1);
```

means:

- `currentPage` starts as `1`
- `setCurrentPage` changes it later

### Meaning of each state

- `currentPage`: which pagination page is currently active
- `sortOption`: the selected sort option
- `searchTerm`: what the user typed in the search input
- `isSearchOpen`: whether the search input is expanded visually

---

## 9. `useEffect`

```js
useEffect(() => {
  setCurrentPage(1);
}, [products, sortOption, searchTerm]);
```

This effect resets the page back to page 1 whenever:

- the products list changes
- the sort option changes
- the search term changes

### Why that matters

Imagine the user is on page 4 and then types a search.

The search might return only 1 page of results.

If the page stayed on 4, the screen could appear empty.

So this effect makes sure the view always returns to page 1 after a major change.

### Dependency array

```js
[products, sortOption, searchTerm]
```

This tells React when to rerun the effect.

---

## 10. Sorting Function

```js
const sortProducts = (items) => {
  switch (sortOption) {
    case "price-low":
      return [...items].sort(
        (a, b) =>
          Number(a.price.replace(/,/g, "")) -
          Number(b.price.replace(/,/g, ""))
      );
    case "price-high":
      return [...items].sort(
        (a, b) =>
          Number(b.price.replace(/,/g, "")) -
          Number(a.price.replace(/,/g, ""))
      );
    case "name":
      return [...items].sort((a, b) => a.name.localeCompare(b.name));
    default:
      return items;
  }
};
```

### Why this function exists

It receives an array and sorts it based on the current `sortOption`.

### `switch`

`switch` checks one value against multiple cases.

Here it checks the current sort option.

### Why `[...items]`

The spread operator:

```js
[...items]
```

creates a copy of the array.

That matters because `.sort()` mutates the array in place.

In React, it is safer not to mutate original arrays directly.

### Price conversion

Your prices are strings, likely with commas, such as:

```js
"12,000"
```

That is why the code does:

```js
a.price.replace(/,/g, "")
```

This removes commas using a regular expression.

- `/.../` creates a regex
- `,` means the comma character
- `g` means global, so remove every comma

Then:

```js
Number(...)
```

converts the string into a real number for correct sorting.

### `localeCompare`

```js
a.name.localeCompare(b.name)
```

This compares strings alphabetically.

It is better than trying to manually compare letters.

---

## 11. Search Logic

```js
const normalizedSearch = searchTerm.trim().toLowerCase();
```

This cleans the input before using it.

- `trim()` removes spaces at the beginning and end
- `toLowerCase()` makes everything lowercase

This helps search behave more naturally.

### Main search logic

```js
const filteredProducts = normalizedSearch
  ? products.filter((product) =>
      `${product.name} ${product.description} ${product.category}`
        .toLowerCase()
        .includes(normalizedSearch)
    )
  : products;
```

This is a ternary expression:

```js
condition ? valueIfTrue : valueIfFalse
```

So:

- if search text exists, filter the products
- if search text is empty, just use the full array

### Template literal

```js
`${product.name} ${product.description} ${product.category}`
```

This creates one combined string from several product fields.

That means the search can match:

- the product name
- the product description
- the product category

### `includes`

```js
.includes(normalizedSearch)
```

returns `true` if the combined text contains the search text.

If true, the product stays in the filtered array.

---

## 12. Data Processing Order

```js
const sortedProducts = sortProducts(filteredProducts);
const totalPages = Math.ceil(sortedProducts.length / itemsPerPage);
const startIndex = (currentPage - 1) * itemsPerPage;
const endIndex = startIndex + itemsPerPage;
const currentItems = sortedProducts.slice(startIndex, endIndex);
```

The order is:

1. search/filter the products
2. sort the filtered result
3. split the sorted result into pages
4. take the current page items

### `Math.ceil`

Rounds up to the nearest whole number.

Example:

- 25 products
- 12 per page
- `25 / 12 = 2.08`
- `Math.ceil(2.08) = 3`

So you need 3 pages.

### `slice(startIndex, endIndex)`

This returns only part of the array.

That is how the current page gets its products.

---

## 13. Page Change Function

```js
const handlePageChange = (pageNum) => {
  setCurrentPage(pageNum);
  window.scrollTo({ top: 0, behavior: "smooth" });
};
```

This updates the current page and scrolls the user back to the top.

That makes pagination feel smoother.

---

## 14. Optional Heading Section

```js
{(eyebrow || title || description) && (
  <div className="shop-category-hero">
    {eyebrow && <p className="shop-category-eyebrow">{eyebrow}</p>}
    {title && <h1>{title}</h1>}
    {description && <p>{description}</p>}
  </div>
)}
```

This is conditional rendering.

### `&&` in JSX

```js
condition && <Something />
```

means:

- if the condition is true, render it
- if false, render nothing

This allows `ProductListing` to support pages with headings and pages without headings.

---

## 15. Search UI Section

```js
className={`shop-search ${isSearchOpen ? "open" : ""}`}
```

This builds a dynamic class name.

If `isSearchOpen` is true, the class includes `open`.

That is what lets CSS animate the search open state.

### Search open events

```js
onMouseEnter={() => setIsSearchOpen(true)}
```

Open when mouse enters.

```js
onMouseLeave={() => {
  if (!searchTerm) {
    setIsSearchOpen(false);
  }
}}
```

Close when the mouse leaves, but only if there is no typed search text.

That prevents the input from collapsing while the user is still using it.

### Search toggle button

```js
onClick={() => setIsSearchOpen((current) => !current)}
```

This toggles the search open or closed.

It uses a functional update:

- `current` is the existing state value
- `!current` flips it

This is the safest way to toggle state based on its previous value.

### Controlled input

```js
value={searchTerm}
onChange={(e) => setSearchTerm(e.target.value)}
```

This makes the input controlled by React state.

That means the displayed text comes from `searchTerm`, and typing updates that state.

---

## 16. Item Count

```js
{sortedProducts.length > 0
  ? `Showing ${startIndex + 1}-${Math.min(
      endIndex,
      sortedProducts.length
    )} of ${sortedProducts.length} items`
  : "Showing 0 items"}
```

This uses a ternary to show:

- the proper range if products exist
- or `Showing 0 items` if no results exist

### Why `Math.min(...)`

This keeps the last number correct on the final page.

Without it, the end number might go past the real product count.

---

## 17. Sort Dropdown

```js
<select
  id="sort"
  name="sort"
  value={sortOption}
  onChange={(e) => setSortOption(e.target.value)}
>
```

This is a controlled dropdown.

- `value={sortOption}` means React controls the current selection
- `onChange` updates the state when the user chooses another option

When the state changes, React rerenders and the sorting logic runs again.

---

## 18. Product Cards

```js
{currentItems.map((product) => (
  <ProductCard
    key={product.id}
    id={product.id}
    name={product.name}
    image={product.image}
    description={product.description}
    price={product.price}
    btn={product.buttonText}
  />
))}
```

### `map()`

`map()` loops through an array and returns new output for each item.

Here it creates one `ProductCard` per product.

### `key`

React needs a unique `key` when rendering lists.

That helps React track each item correctly.

---

## 19. Empty State

```js
{currentItems.length === 0 ? (
  <p className="no-products">
    {normalizedSearch
      ? `No products match "${searchTerm}".`
      : emptyMessage}
  </p>
) : (
```

This means:

- if no products are available for the current result, show a message
- otherwise render the product grid

If the user searched for something, the message becomes search-specific.

That makes the UI clearer.

---

## 20. Pagination Buttons

```js
{totalPages > 1 && (
  <div className="pagination">
    {Array.from({ length: totalPages }, (_, index) => (
      <button
        key={index}
        className={`page-btn ${
          currentPage === index + 1 ? "active" : ""
        }`}
        onClick={() => handlePageChange(index + 1)}
      >
        {index + 1}
      </button>
    ))}
  </div>
)}
```

### What this does

If there is more than one page, create page buttons.

### `Array.from`

This creates an array based on the page count so buttons can be rendered dynamically.

### `index + 1`

Indexes start at 0, but page numbers should start at 1.

### Active class

If the button number matches `currentPage`, the `active` class is added.

---

## 21. Why This Structure Is Good

This structure avoids duplication.

Without `ProductListing.js`, you would need to repeat the same code in:

- `Shop.js`
- `ShopCategory.js`

That repeated code would include:

- search logic
- sort logic
- pagination logic
- product card rendering
- empty state logic

By reusing `ProductListing.js`, the app becomes:

- easier to maintain
- easier to update
- easier to debug
- more consistent

---

## 22. Mental Model To Remember

Use this sentence:

- `Shop.js` decides to send all products
- `ShopCategory.js` decides to send filtered products
- `ProductListing.js` decides how to display the products it receives

That is the clean separation of responsibility.

---

## 23. Final Beginner Summary

If you want the shortest explanation:

### `Shop.js`

This is the all-products page.

It gets all products from context and sends them to `ProductListing`.

### `ShopCategory.js`

This is the category page.

It gets all products, filters them by category, and sends the filtered list to `ProductListing`.

### `ProductListing.js`

This is the reusable display component.

It receives a product list and handles search, sorting, pagination, empty states, and rendering of product cards.

---

## 24. One Last Practical Way To Think About It

When the user visits `/shop`:

- `Shop.js` sends all products
- `ProductListing.js` displays them

When the user visits a category route:

- `ShopCategory.js` filters the products first
- `ProductListing.js` displays only that filtered set

So the display engine is shared, but the input data changes depending on the page.
