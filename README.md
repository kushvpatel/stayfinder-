# StayFinder – beginner React project (Airbnb-style)

## Run it
1. Install Node.js (https://nodejs.org, LTS version).
2. Open this folder in VS Code, then open the terminal (Ctrl+`).
3. Run:

       npm install
       npm run dev

4. Open the link it prints (usually http://localhost:5173).

## Project structure
- `src/data.js` – the listings (edit or add your own)
- `src/App.jsx` – app shell: header, navigation and which page is showing
- `src/pages/Home.jsx` – the home (landing) page
- `src/pages/Login.jsx` – log in / create account page
- `src/pages/Orders.jsx` – "My orders" page listing the user's paid bookings
- `src/utils/bookings.js` – saves and loads bookings (browser storage, per user)
- `src/utils/payment.js` – opens Razorpay Checkout and talks to the server
- `server/` – payment server (Express): creates orders and verifies payments
- `src/utils/auth.js` – demo sign-up and log-in logic (browser storage, hashed passwords)
- `src/pages/Explore.jsx` – search, filters, sorting, compare and saved stays
- `src/components/ListingCard.jsx` – one listing card (props)
- `src/components/BookingModal.jsx` – booking popup (its own state)
- `src/components/ComparePanel.jsx` – side-by-side comparison of up to 3 stays
- `src/hooks/useLocalStorage.js` – a custom hook that remembers saved stays
- `src/styles.css` – all styling, with dark mode

## New in this version
- Editorial design (serif headings, calm palette)
- Sort, amenity filter, and a results summary (average price, top rated, best value)
- Value index = rating points per $100 per night
- Compare up to 3 stays; saved stays persist after refresh

## How the pages work
There is no router library. `App.jsx` keeps a `page` value ("home" or "explore") in state and
shows the matching page. Home passes a search or category to Explore through `onExplore`.

## Login (demo)
Create an account on the Login page, then log in. You must be logged in to press Reserve.
Accounts are stored only in your browser (localStorage) and passwords are hashed with SHA-256,
but this is for learning: a real site needs a backend server to check passwords safely.

## Payments with Razorpay (test mode)
Payments need a small backend, because Razorpay's secret key must never be placed in browser code.
This project has two parts: the website (this folder) and a payment server (`server/`).

1. Create a free Razorpay account (razorpay.com) and switch the dashboard to **Test Mode**.
2. Go to Account & Settings -> API Keys and generate test keys (they start with `rzp_test_`).
3. In the `server` folder: copy `.env.example` to `.env` and paste your Key ID and Key Secret.
4. Start the payment server (terminal 1):

       cd server
       npm install
       npm start

5. Start the website (terminal 2, in the main folder):

       npm install
       npm run dev

6. Log in, open a stay, press **Pay with Razorpay**. In test mode no real money moves.
   Use Razorpay's test details, for example card 4111 1111 1111 1111 with any future expiry
   and any CVV, or UPI id `success@razorpay` (see Razorpay's "test card details" docs).

How it works: the website asks the server for an order -> the server works out the price and
creates the order with Razorpay -> Razorpay Checkout opens -> after paying, the server checks
the payment signature -> the website shows "Payment successful".

Notes:
- Prices are in dollars on the site; payment is charged in rupees at a demo rate of 83 (change
  `USD_TO_INR` in `src/config.js` and `server/.env` together).
- Going live needs a Razorpay account activated with KYC, live keys, a real database to save
  bookings, and a hosted server. Never commit `.env` or share the Key Secret.

## My orders
After a successful payment the booking is saved and appears under **My orders** in the header
(shown when you are logged in). Each user sees only their own bookings. For this demo the bookings
are kept in the browser (localStorage), so they do not follow you to another browser or device.
A real site would store them in a database on the server.

## Adding real photos
Put one photo per stay in `public/images/` using the names in `src/data.js`
(for example `beach-house.jpg`, `mountain-cabin.jpg`). Landscape photos around
800x600 px work best. Until a file exists, that stay shows its emoji instead.
Free sources: unsplash.com and pexels.com (check each photo's licence).
You can also change the `image` field to any web address.

## Ideas to practice
- Add a new listing in `data.js`
- Add a "Guests" filter
- Load listings from an API with `useEffect`
