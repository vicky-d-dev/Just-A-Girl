# App Routing Code Note

This note explains:

- `src/App.js`
- how the app uses routes
- how `Shop`, `ShopCategory`, and other pages are connected

---

## 1. Why This File Matters

`App.js` is the main connection point of the application.

It sets up:

- the product provider
- the router
- the navbar
- the page routes

This is the file that decides which component should render for each URL path.

---

## 2. Main Ideas Inside `App.js`

The file uses:

- `BrowserRouter`
- `Routes`
- `Route`
- `ProductProvider`
- page components like `Shop`, `ShopCategory`, `Product`, and others

---

## 3. What Routing Means

Routing means:

"Show different components depending on the current URL."

Example:

- `/shop` shows the shop page
- `/cart` shows the cart page
- `/product/4` shows one product detail page

---

## 4. Important React Router Pieces

### `BrowserRouter`

Wraps the app so routing can work.

### `Routes`

Holds all route definitions.

### `Route`

Defines one URL path and which component should render for that path.

Example:

```js
<Route path="/shop" element={<Shop />} />
```

This means:

When the URL is `/shop`, render the `Shop` component.

---

## 5. Product Provider In `App.js`

`ProductProvider` wraps the router and pages.

That means all pages inside it can access the product context.

This is why files like `Shop.js` and `ShopCategory.js` can call:

```js
useContext(ProductContext)
```

and get products.

---

## 6. How Shop And Category Routes Connect

Example routes:

```js
<Route path="/shop" element={<Shop />} />
<Route path="/skinsanctuary" element={<ShopCategory category={"D'Glow Rooms"} />} />
<Route path="/accessories" element={<ShopCategory category={"Accessory Vault"} />} />
```

### `/shop`

Renders `Shop`.

`Shop` sends all products to `ProductListing`.

### Category routes

Render `ShopCategory` and pass a category prop.

Example:

```js
<ShopCategory category={"Accessory Vault"} />
```

That tells `ShopCategory` which category to filter by.

So `App.js` is what supplies the category name to the category page.

---

## 7. How The Product Page Route Works

Example:

```js
<Route path="/product/:productId" element={<Product />} />
```

### `:productId`

This is a route parameter.

It means the URL can contain a dynamic value there.

Example:

- `/product/1`
- `/product/8`
- `/product/25`

All of those can match the same route pattern.

Inside the `Product` page, that id can be read and used to find the correct product.

---

## 8. How This Connects To The Shop System

The connection is:

- `App.js` decides which page should load
- `Shop.js` or `ShopCategory.js` prepare the product list
- `ProductListing.js` renders the interface
- `ProductCard.js` renders each item in the grid

So `App.js` is the top-level traffic controller.

---

## 9. Short Summary

`App.js` connects the whole app together.

It defines the routes, wraps the app in the product provider, and decides which page shows for each URL.
