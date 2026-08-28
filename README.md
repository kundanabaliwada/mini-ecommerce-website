# StyleCart Mini Ecommerce Website

A responsive mini ecommerce website built with HTML, CSS, and JavaScript. It includes a modern storefront, product browsing, category filtering, search, sorting, cart management, coupon discount, and checkout-style order form.

## Features

- Responsive ecommerce homepage
- Product grid with 20 products
- 5 products in each category: Fashion, Electronics, Accessories, and Home
- Search products by name or description
- Filter products by category
- Sort products by price or rating
- Add items to cart
- Cart drawer with quantity controls and remove action
- Wishlist drawer for viewing saved products later
- Move products from cart to wishlist
- Move products from wishlist back to cart
- Cart data saved in browser local storage
- Wishlist data saved in browser local storage
- Order summary with delivery charge and coupon discount
- Checkout form validation

## Coupon

Use coupon code `STYLE10` for 10% off orders above Rs. 1,499.

## Tech Stack

- HTML
- CSS
- JavaScript

## Folder Structure

```text
mini-ecommerce-website/
  frontend/
    index.html
    style.css
    script.js
```

## Where to Read the Code

- `frontend/index.html` contains the website structure.
- `frontend/style.css` contains the full responsive design.
- `frontend/script.js` contains products, filters, cart, wishlist, coupon, and checkout logic.

## Run the Frontend

```bash
cd frontend
python -m http.server 5500
```

Open `http://localhost:5500`.
