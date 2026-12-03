import React, { useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { Link } from "react-router-dom";
import products from "../../products/products";
import ProductCard from "../../shared/ProductCard";
import "../../styles/sections/home/TopSellers.css";

const bestsellers = products.filter((product) => product.topSelling);
const tabletQuery = "(min-width: 601px) and (max-width: 1100px)";

function subscribeToLayout(update) {
  const media = window.matchMedia?.(tabletQuery);
  media?.addEventListener("change", update);
  return () => media?.removeEventListener("change", update);
}

function getPageSize() {
  return window.matchMedia?.(tabletQuery).matches ? 3 : 4;
}

export default function TopSellers() {
  const pageSize = useSyncExternalStore(subscribeToLayout, getPageSize);
  const pageCount = Math.ceil(bestsellers.length / pageSize);
  const [activePage, setActivePage] = useState(0);
  const rowRef = useRef(null);

  useLayoutEffect(() => {
    if (rowRef.current) rowRef.current.scrollLeft = 0;
    setActivePage(0);
  }, [pageSize]);

  function goToPage(index) {
    const row = rowRef.current;
    const page = row.children[index];
    if (page) row.scrollTo({ left: page.offsetLeft });
  }

  function syncPage(event) {
    const row = event.currentTarget;
    if (row.children.length < 2) return;
    const pageStep = row.children[1].getBoundingClientRect().left - row.children[0].getBoundingClientRect().left;
    if (!pageStep) return;
    const index = Math.round(row.scrollLeft / pageStep);
    setActivePage(Math.max(0, Math.min(index, pageCount - 1)));
  }

  if (!pageCount) return null;

  return (
    <section className="top-selling" id="bestsellers" aria-labelledby="ts-title">
      <div className="ts-header">
        <h2 id="ts-title">
          Top-Selling Products <br />
          of the week Collection
        </h2>
        <div className="ts-intro">
          <p>If we were shopping together, I&rsquo;d show you these first. They&rsquo;re the pieces our girls have been taking home all week. Which one caught your eye?</p>
          <Link to="/shop" className="ts-shop">Shop now <span aria-hidden="true">&rarr;</span></Link>
        </div>
        {pageCount > 1 && (
          <div className="ts-arrows">
            <button type="button" aria-label="Previous bestsellers" disabled={activePage === 0} onClick={() => goToPage(activePage - 1)}>&lsaquo;</button>
            <button type="button" aria-label="Next bestsellers" disabled={activePage === pageCount - 1} onClick={() => goToPage(activePage + 1)}>&rsaquo;</button>
          </div>
        )}
      </div>

      <div className="ts-row" ref={rowRef} onScroll={syncPage}>
        {Array.from({ length: pageCount }, (_, index) => (
          <div className="ts-page" key={index} role="group" aria-label={`Bestsellers, group ${index + 1} of ${pageCount}`}>
            {bestsellers.slice(index * pageSize, (index + 1) * pageSize).map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                image={product.image}
                name={product.name}
                price={product.price}
                btn={product.buttonText}
                showDescription={false}
              />
            ))}
          </div>
        ))}
      </div>

      <div className="ts-footer">
        {pageCount > 1 && (
          <div className="ts-dots" role="group" aria-label="Bestseller pages">
            {Array.from({ length: pageCount }, (_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Show bestseller group ${index + 1} of ${pageCount}`}
                aria-current={index === activePage ? "true" : undefined}
                onClick={() => goToPage(index)}
              />
            ))}
          </div>
        )}
        <Link to="/shop" className="ts-shop">Shop all <span aria-hidden="true">&rarr;</span></Link>
      </div>
    </section>
  );
}
