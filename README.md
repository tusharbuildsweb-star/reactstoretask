# ANWY Store

A modern, responsive e-commerce shopping cart application built with React and Tailwind CSS. This project demonstrates fetching products from an API, managing cart state, and providing a seamless user experience.

## Features

-   **Dynamic Product Listing**: Fetches products from the Fake Store API.
-   **Shopping Cart**: Add items to cart, remove items, and view total price.
-   **Modern UI/UX**:
    -   Responsive design for mobile, tablet, and desktop.
    -   Glassmorphism effects on the Navbar.
    -   Smooth animations (fade-in, slide-in drawer).
    -   Interactive hover states.
-   **Validation**: Prevents adding duplicate items to the cart with an alert.

## Tech Stack

-   **React**: Component-based UI.
-   **Tailwind CSS**: Utility-first styling for rapid and modern design.
-   **Fake Store API**: Mock data for products.
-   **Vite**: Fast build tool.


## Project Structure

-   `src/App.jsx`: Main application logic, state management (products, cart), and routing.
-   `src/components/Navbar.jsx`: Sticky navigation bar with cart count.
-   `src/components/ProductCard.jsx`: Displays individual product details.
-   `src/components/CartModal.jsx`: Slide-out drawer showing cart items and total.
-   `src/index.css`: Global styles, Tailwind directives, and animations.
