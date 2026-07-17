# Product Display Code Note

This note explains the product detail flow in these files:

- `src/pages/Product.js`
- `src/products/ProductDisplay.js`
- `src/products/Breadcrumbs.js`

The goal is not only to explain what the code does, but also why some logic was written that way.

---

## 1. Big Picture

These three files work together to build the product detail page.

- `Product.js` finds the correct product based on the URL
- `ProductDisplay.js` renders the product detail layout
- `Breadcrumbs.js` renders the small path navigation above the product details

So the flow is:

1. user opens a URL like `/product/18`
2. `Product.js` reads `18` from the route
3. `Product.js` finds the matching product from context
4. `Product.js` passes that product object into `ProductDisplay`
5. `ProductDisplay` renders the page
6. `Breadcrumbs` uses that same product to show `Home > Category > Product Name`

---

## 2. `Product.js`

Current file:

```js
import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import { ProductContext } from "../products/ProductContext";
import ProductDisplay from "../products/ProductDisplay";

const Product = () => {
  const { products } = useContext(ProductContext);
  const { productId } = useParams();
  const product = products.find((p) => p.id === Number(productId));
  
  return (
    <div className="shoP-PRO">
      <ProductDisplay product={product} />
    </div>
  );
};

export default Product;
```

### What this file does

This file acts like a bridge between the route and the product detail UI.

Its job is:

1. get all products from context
2. read the `productId` from the current URL
3. find the matching product
4. pass that product into `ProductDisplay`

### Important syntax

#### `useParams()`

This comes from React Router.

It reads dynamic values from the URL.

If your route is:

```js
/product/:productId
```

and the current URL is:

```js
/product/18
```

then:

```js
const { productId } = useParams();
```

gives:

```js
productId === "18"
```

Notice that route params come in as strings.

#### `Number(productId)`

Your product ids in `products.js` are numbers, not strings.

So this conversion is necessary:

```js
Number(productId)
```

Why this logic was written this way:

- `useParams()` returns a string
- `products.find(...)` compares with numeric ids
- without `Number(...)`, the match could fail

#### `products.find((p) => p.id === Number(productId))`

`find()` returns the first item in the array that matches a condition.

So this means:

"Find the product whose id is equal to the route id."

Why `find()` was chosen:

- we only want one product, not many
- `filter()` would return an array
- `find()` returns the single matching object directly

### Why this page stays simple

`Product.js` does not contain layout code.

That was a good decision because this file only needs to prepare data.

The display logic is kept in `ProductDisplay.js`, which makes the code easier to organize and easier to read.

---

## 3. `ProductDisplay.js`

Current file summary:

- gets `product` as a prop
- gets `products` from context
- calculates related products
- keeps track of quantity
- resets quantity and scrolls to top when product changes
- renders the product page layout

### Current structure

```js
import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronRight,
  faHeart,
  faMinus,
  faPlus,
  faTruckFast,
} from "@fortawesome/free-solid-svg-icons";
import { ProductContext } from "./ProductContext";
import Breadcrumbs from "./Breadcrumbs";
import ProductCard from "./ProductCard";
import "./ProductDisplay.css";
import solidStar from "../assets/star-solid-full.svg";
import dullStar from "../assets/star dull.svg";
```

### Why these imports exist

- `useContext` gives access to all products
- `useEffect` is used for reset/scroll behavior
- `useState` stores the current quantity
- `Link` is used for navigation without full page reload
- Font Awesome icons are used for the quantity controls, wishlist, and related section arrow
- `Breadcrumbs` is used inside the right content column
- `ProductCard` is reused for related products
- CSS controls the page layout and visual styling

---

## 4. Category route map

```js
const CATEGORY_LINKS = {
  "D'Glow Rooms": "/skinsanctuary",
  "Accessory Vault": "/accessories",
  "Fashion Lounge": "/fashionedits",
  "Girly Heaven": "/girlyspacedecor",
};
```

### Why this object exists

This object maps category names to their route paths.

That way, when a product belongs to `"Accessory Vault"`, the code knows that the matching page route is `"/accessories"`.

Why this was written as an object:

- cleaner than repeating multiple `if` statements
- easier to update later
- easier to reuse in more than one place

That is why later the code can do:

```js
const categoryLink = CATEGORY_LINKS[product.category] || "/shop";
```

This means:

- if a matching category link exists, use it
- otherwise, fall back to `"/shop"`

Why the fallback exists:

- defensive coding
- if a category is added later and the map is forgotten, the app still has somewhere safe to go

---

## 5. Component setup

```js
const ProductDisplay = ({ product }) => {
  const { products } = useContext(ProductContext);
  const [quantity, setQuantity] = useState(1);
```

### `({ product })`

This means the component receives a prop named `product`.

The prop is destructured immediately in the parameter list.

So instead of writing `props.product`, the code uses `product` directly.

### Why context is used here too

`ProductDisplay` already receives one product, so why also use `ProductContext`?

Because the page also needs the full products array to compute `relatedProducts`.

That is why both are needed:

- `product` for the main page content
- `products` for the related-items section

### `useState(1)`

This creates local state for quantity and starts it at `1`.

Why quantity is local state:

- it changes based on user interaction
- it only matters on this page
- it does not need to be global app state yet

That makes local state the right choice.

---

## 6. Reset logic with `useEffect`

```js
useEffect(() => {
  setQuantity(1);
  window.scrollTo({ top: 0, behavior: "smooth" });
}, [product]);
```

This effect runs whenever `product` changes.

### Why this logic was added

When the user clicks a related product, the app stays in the same page type but loads a different product object.

Without this effect:

- the old quantity might remain
- the page could stay scrolled halfway down

That would feel messy.

So this effect was written to make product-to-product navigation feel intentional.

Why `[product]` is in the dependency array:

- React should rerun this logic when the product changes
- not on every render

That is the correct dependency choice here.

---

## 7. Missing product guard

```js
if (!product) {
  return (
    <div className="product-display product-display--missing">
      Product not found.
    </div>
  );
}
```

This is called a guard clause.

Why it is important:

- it prevents the component from trying to read `product.name`, `product.image`, etc. when `product` is `undefined`
- without it, the app could crash

Why this logic was written early:

- fail fast
- keep the rest of the component simpler

Once the guard passes, the rest of the code can safely assume `product` exists.

---

## 8. Related products logic

```js
const relatedProducts = products
  .filter((item) => item.category === product.category && item.id !== product.id)
  .slice(0, 4);
```

### What this does

It builds the related-products list by:

1. keeping only products in the same category
2. removing the current product itself
3. taking the first 4 items

### Why `filter()` is used

Because we want multiple matching products, not just one.

### Why `item.id !== product.id`

Without this condition, the current product could appear again inside the related section.

That would not make sense.

### Why `.slice(0, 4)`

This limits the section so it stays compact.

Why that decision makes sense:

- too many related items would make the page heavy
- 4 is enough to suggest more options without distracting from the main product

### Why `useMemo` was removed

Earlier this logic used `useMemo`, but it was cleaned up.

Why that cleanup was reasonable:

- the products array here is small
- the calculation is not expensive
- plain code is easier to read for now

This is a good example of preferring clarity over unnecessary optimization.

---

## 9. Quantity helper functions

```js
const decreaseQuantity = () => {
  setQuantity((current) => Math.max(1, current - 1));
};

const increaseQuantity = () => {
  setQuantity((current) => current + 1);
};
```

### Why helper functions were created

These could have stayed inline in the JSX, but moving them out makes the JSX cleaner.

That was a readability decision.

### Why `Math.max(1, current - 1)`

This ensures quantity never goes below `1`.

Why this matters:

- quantity `0` or negative values would not make sense for add-to-cart
- the UI should prevent invalid states

This is a small but good defensive UI rule.

### Why the updater function form is used

```js
setQuantity((current) => current + 1)
```

This uses the previous state value safely.

That is better than assuming the old value manually.

---

## 10. Main layout

```js
<section className="product-display">
  <div className="product-display__top">
```

This creates the outer page wrapper and the top layout section.

The top area is split into:

- left side: main image
- right side: product information

Why this structure was chosen:

- product pages usually separate image and details clearly
- easier to style responsively
- easier to scan as a shopper

---

## 11. Breadcrumb placement

```js
<div className="productdisplay-right">
  <Breadcrumbs product={product} />
  <p className="productdisplay-label">{product.category}</p>
  <h1>{product.name}</h1>
```

### Why `Breadcrumbs` is inside `ProductDisplay`

Originally, breadcrumb rendering can easily end up floating above the entire page layout.

Moving it inside the right content column was the better structural choice.

Why:

- it keeps breadcrumb visually tied to the product information
- it avoids awkward placement above the image
- it gives better control over spacing

This is a good example of fixing a layout issue structurally instead of forcing CSS to compensate for the wrong HTML structure.

---

## 12. Rating line

```js
<div className="productdisplay-right-star">
  <div className="productdisplay-stars" aria-label="Rated 4 out of 5 stars">
    ...
  </div>
  <p>4.0 rating | 122 reviews</p>
</div>
```

### Why the star images have `alt=""` and `aria-hidden="true"`

The stars are decorative because the meaningful text is already given in the `aria-label` and text line.

That means screen readers do not need to read "star, star, star" five times.

This is a small accessibility improvement.

---

## 13. In-stock badge

```js
<div className="productdisplay-meta">
  <p className="productdisplay-stock">In stock</p>
</div>
```

Earlier versions had extra label boxes like category and availability.

That was simplified.

Why this simplification was a good decision:

- less visual clutter
- more direct information
- category is already shown above the title

This is a case where removing UI made the page stronger.

---

## 14. Action section

```js
<div className="productdisplay-action-block">
  <div className="productdisplay-action-row">
    <div className="productdisplay-quantity">...</div>
    <button className="productdisplay-btn-add" type="button">
      Add to Cart
    </button>
  </div>

  <Link className="productdisplay-wishlist" to="/wishlist">
    <FontAwesomeIcon icon={faHeart} />
    Add to Wishlist
  </Link>
</div>
```

### Why quantity and add-to-cart are on the same row

This was done to make the primary action feel tighter and more practical.

Why this arrangement works:

- user sees quantity and cart action together
- fewer vertical gaps
- feels more like a real product purchase control area

### Why wishlist is below

Wishlist is a secondary action, not the main one.

Putting it below creates better action hierarchy:

- primary: add to cart
- secondary: add to wishlist

That was the right UX choice.

---

## 15. Fast order handling card

```js
<article className="productdisplay-benefit-card">
```

This is a small trust/info card.

Earlier the page had more extra info sections, but they were trimmed down.

Why only this one was kept:

- it adds a useful reassurance
- it does not overload the page
- it keeps the detail view cleaner

That decision balances information and simplicity.

---

## 16. Related products section

```js
{relatedProducts.length > 0 && (
  <section className="productdisplay-related">
```

This is conditional rendering.

It means:

- only show the related section if there are related products

Why this is important:

- prevents empty sections
- avoids wasted page space
- keeps the layout honest

### Why `ProductCard` is reused

Inside the related section:

```js
{relatedProducts.map((item) => (
  <ProductCard ... />
))}
```

This reuses the same product card component already used elsewhere in the project.

Why that is a good choice:

- consistent UI
- less duplicate code
- easier maintenance

### Why mobile grid was adjusted

On this page, the related section was later changed so mobile still shows two products per row instead of one, except on very tiny screens.

Why that change made sense:

- it matches the visual rhythm of `Shop` and `ShopCategory`
- full-width single cards felt too stretched
- keeping two per row gives a more natural product-grid feel

---

## 17. `Breadcrumbs.js`

Current file:

```js
import React from 'react';
import './Breadcrumbs.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAngleRight } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';

const Breadcrumbs = ({ product }) => {
  if (!product) {
    return <div className="breadcrum">Product not found.</div>;
  }

  const categoryRoutes = {
    "D'Glow Rooms": '/skinsanctuary',
    "Accessory Vault": '/accessories',
    "Fashion Lounge": '/fashionedits',
    "Girly Heaven": '/girlyspacedecor'
  };

  const categoryLink = categoryRoutes[product.category] || '/';

  return (
    <div className="breadcrum">
      <Link to="/">Home</Link>
      <FontAwesomeIcon icon={faAngleRight} />
      <Link to={categoryLink}>{product.category}</Link>
      <FontAwesomeIcon icon={faAngleRight} />
      <span>{product.name}</span>
    </div>
  );
};

export default Breadcrumbs;
```

### What this file does

It displays the small path trail above the product details.

Example:

```text
Home > Accessory Vault > Pearl Hug
```

### Why it has its own route map

It needs to know which category page each category name should link to.

The route map lets the breadcrumb build the correct category link.

### Why the current product name is a `span`, not a `Link`

The user is already on that page.

So the last breadcrumb item is not clickable.

That is the correct breadcrumb behavior.

### Why the product name is visually stronger

The breadcrumb CSS was adjusted so:

- `Home` and category stay lighter
- current product is bolder

Why this makes sense:

- breadcrumb should emphasize current location
- previous path items are navigation aids, not the main focus

---

## 18. Why some sections were removed during cleanup

The product page originally had more filler structure:

- extra information panels
- more decorative layout pieces
- repeated data blocks

Some of those were removed.

Why that was the right move:

- not every ecommerce pattern is useful for your actual content
- too much UI can make a page feel fake or bloated
- simpler pages are easier to maintain and easier for users to scan

This is an important real-world lesson:

good UI is not about adding more sections  
good UI is about keeping the sections that actually help

---

## 19. Main design decisions in this product page

### Decision 1: keep the page data-driven

The page is built from the `product` object and the `products` array.

That keeps it consistent with the rest of the app.

### Decision 2: keep route logic in `Product.js`

This prevents the display component from needing to care about route params.

That is better separation of concerns.

### Decision 3: place breadcrumb inside the content column

This fixed the alignment problem structurally.

### Decision 4: use plain derived values instead of `useMemo`

This keeps the code easier to understand because the related-products calculation is small and cheap.

### Decision 5: keep only one trust/info card

This reduced clutter and kept the page more believable.

### Decision 6: reuse `ProductCard` for related products

This keeps the project more maintainable and visually consistent.

---

## 20. Final summary

### `Product.js`

Finds the correct product from the route id and passes it into the display component.

### `ProductDisplay.js`

Builds the actual product detail page:

- image
- breadcrumb
- category
- title
- rating
- price
- stock
- description
- quantity
- add to cart
- wishlist
- one trust card
- related products

### `Breadcrumbs.js`

Shows the navigation trail and links back to home and the current category page.

---

## 21. One short mental model to remember

Use this:

- `Product.js` decides which product to show
- `ProductDisplay.js` decides how to show it
- `Breadcrumbs.js` helps the user understand where they are

That is the clean separation of responsibility.
