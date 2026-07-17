# Product Card Code Note

This note explains:

- `src/products/ProductCard.js`
- how one product card is rendered
- how `ProductListing.js` uses it

---

## 1. Why This File Matters

`ProductCard.js` is the component that displays one single product.

`ProductListing.js` handles the whole list, but each individual product on the screen is rendered by `ProductCard.js`.

So the relationship is:

- `ProductListing.js` loops through products
- for each product, it renders one `ProductCard`

---

## 2. The Current File

```js
import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart } from "@fortawesome/free-solid-svg-icons";
import "./ProductCard.css";

const ProductCard = ({
  id,
  image,
  name,
  description,
  price,
  btn = "Add to cart",
  variant = "normal",
  showActions = true,
  showDescription = true,
  className = "",
}) => {
  return (
    <article className={`product-card item item--${variant} ${className}`.trim()}>
      <div className="product-card__image-container item-image-container">
        <Link to={`/product/${id}`}>
          <img src={image} alt={name} />
        </Link>

        {showActions && (
          <>
            <div className="product-card__wishlist heart-icon">
              <Link to="/cart" aria-label={`Save ${name} for later`}>
                <FontAwesomeIcon icon={faHeart} className="heart" />
              </Link>
            </div>

            <Link to={`/product/${id}`} className="product-card__quick-view quick-view-bar">
              Quick View
            </Link>
          </>
        )}
      </div>

      <div className="product-card__details item-details">
        <div className="product-card__name product-name">
          <Link to={`/product/${id}`}>
            <h4>{name}</h4>
          </Link>
        </div>

        {showDescription && (
          <p className="product-card__description write-up">{description}</p>
        )}

        <div className="product-card__footer price-btn">
          <p className="product-card__price price">#{price}</p>

          {showActions && (
            <Link to="/cart" className="product-card__cta add-to-cart">
              <button type="button">{btn}</button>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
```

---

## 3. What It Does

This component receives props for one product and displays:

- image
- name
- description
- price
- action buttons

It does not know anything about the full product list.

It only knows how to display one product at a time.

---

## 4. Important Props

### `id`

Used to build links to the product detail page.

### `image`

Displayed inside the card.

### `name`

Displayed as the product title.

### `description`

Optional product text below the title.

### `price`

Displayed under the description.

### `btn = "Add to cart"`

This is a default prop value.

If no `btn` prop is passed, the button text becomes `"Add to cart"`.

### `showActions = true`

Controls whether action UI appears.

If true, the card shows:

- wishlist icon
- quick view link
- button area

### `showDescription = true`

Controls whether the description paragraph is rendered.

### `className = ""`

Allows extra CSS classes to be passed in from outside.

---

## 5. Template Literals In `className`

```js
className={`product-card item item--${variant} ${className}`.trim()}
```

This builds a dynamic class string.

### Why this is useful

It always includes the main product card classes, but can also add:

- a variant class
- any custom class passed in

### `.trim()`

Removes extra spaces at the beginning or end of the final string.

---

## 6. Links

### `Link`

`Link` comes from `react-router-dom`.

It allows navigation without reloading the whole page.

Example:

```js
<Link to={`/product/${id}`}>
```

This creates a link to the product details page using the product id.

---

## 7. Conditional Rendering

```js
{showActions && (...)}
```

and

```js
{showDescription && (...)}
```

These use conditional rendering.

If the condition is true, the JSX appears.

If false, nothing is rendered.

---

## 8. Connection To `ProductListing.js`

Inside `ProductListing.js`, this happens:

```js
currentItems.map((product) => (
  <ProductCard
    key={product.id}
    id={product.id}
    name={product.name}
    image={product.image}
    description={product.description}
    price={product.price}
    btn={product.buttonText}
  />
))
```

So `ProductListing.js` loops through the list, and each item becomes one `ProductCard`.

That means:

- `ProductListing.js` handles the whole list
- `ProductCard.js` handles one product box

---

## 9. Short Summary

`ProductCard.js` is the single-product display component.

It receives props for one product and renders the visual card used inside the product grid.
