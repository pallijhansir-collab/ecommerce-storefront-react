# ShopEase – E-Commerce Storefront (React)

Responsive React storefront for Milestone Project 2. Product data is fetched from the free Fake Store API.

## Features
- Product listing with image, title, price, category and rating from the API.
- Loading and error states with retry.
- Product details route (`/product/:id`).
- Add to cart from product cards and details.
- Cart quantity increase/decrease, remove and grand total.
- Live cart badge and cart persistence using localStorage.
- Category filter, title search and price sorting.
- Empty cart and no-results states.
- React Router 404 page and responsive mobile/tablet/desktop layout.

## Tech stack
React, Vite, React Router, Context API, useState, useEffect, useMemo, useContext, Fetch API and plain CSS.

## Run locally
Install Node.js LTS, open this folder in VS Code terminal, then run:
```bash
npm install
npm run dev
```
Open the local URL shown by Vite (usually http://localhost:5173).

Build for production:
```bash
npm run build
npm run preview
```

## API endpoints
- `GET https://fakestoreapi.com/products`
- `GET https://fakestoreapi.com/products/:id`
- `GET https://fakestoreapi.com/products/categories`

No API key is required. The cart is managed in React state and localStorage, not the API cart endpoint.

## GitHub
```bash
git init
git add .
git commit -m "Build React e-commerce storefront"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```
For later updates: `git add .`, `git commit -m "Describe update"`, `git push`.

## Deploy
Deploy on Vercel or Netlify by importing the GitHub repository.
- Build command: `npm run build`
- Output directory: `dist`

The `public/_redirects` file supports React Router fallback on Netlify. For Vercel, use the standard Vite framework preset.

## Demo note
Checkout is a demonstration only. It does not collect payment details or process payments.

## AI assistance
AI assistance was used to scaffold parts of the project. Review, understand, and adapt the code before submission so you can explain each component during the viva.
