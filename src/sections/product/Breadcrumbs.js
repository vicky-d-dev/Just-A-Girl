import React from 'react';
import '../../styles/sections/product/Breadcrumbs.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAngleRight } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';

const Breadcrumbs = ({ product }) => {
  if (!product) {
    return <div className="breadcrum">Product not found.</div>;
  }

  // Map category display names to their route paths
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
      {/* <img src={arrow} alt="arrow" /> */}
      
      <Link to={categoryLink}>{product.category}</Link>
      <FontAwesomeIcon icon={faAngleRight} />
      {/* <img src={arrow} alt="arrow" /> */}
      
      <span>{product.name}</span>
    </div>
  );
};

export default Breadcrumbs;
