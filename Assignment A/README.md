# Run & Test

This project contains a frontend (React + Vite + Tailwind) and a backend (Node + Express) to simulate a UPI payment flow.

## Steps to Run (Windows PowerShell)

1) Set up environment files (first time only)

```powershell
Copy-Item .\frontend\.env.example .\frontend\.env -Force
Copy-Item .\backend\.env.example .\backend\.env -Force
```

2) Install dependencies

```powershell
cd frontend; npm install; cd ..
cd backend; npm install; cd ..
```

3) Start the backend (port 4000)

```powershell
cd backend; npm run dev
```

4) In a new terminal, start the frontend (Vite on 5173)

```powershell
cd frontend; npm run dev
```

5) Optional: add the background image

- Save your image as `frontend/public/net.jpg`.
- Visit http://localhost:5173/net.jpg to confirm it loads.

6) Open the app

- Visit http://localhost:5173

## How to Test the Flow

1) Order Summary page
- Shows Product, Description, and Amount from env values.
- Click “Pay via UPI”.

2) UPI deep link and Status page
- The app generates a link like `upi://pay?pa=...&pn=...&am=...&cu=INR&tn=<ORDER_ID>` and tries to open a UPI app.
- After returning to the browser, the Status page shows “Waiting for confirmation…”.

3) Confirm the payment
- Manual: Click “Confirm Payment” to call the backend (`POST /api/confirm-payment`). The backend randomly returns success/failed.
- Automatic (optional): After 3–5 seconds, a simulated SMS marks the payment successful if it matches the amount and merchant.

## Expected Output

- Order Summary:
  - Product name and description are visible in a card.
  - Amount displays as `₹<amount>` and a “Pay via UPI” button is present.

- After clicking “Pay via UPI”:
  - You land on the Status page with a yellow “Waiting” badge and the message “Waiting for confirmation…”.
  - If the desktop cannot open a UPI app, the page still proceeds.

- Manual Confirm (click “Confirm Payment”):
  - Success case: Green “Success” badge, message “Payment confirmed!”, and a green success alert panel.
  - Failure case: Red “Failed” badge, message “Payment failed. Please try again.”, and a red failure alert panel.

- Automatic SMS Simulation (optional):
  - After 3–5 seconds, the message updates to “Your UPI payment of ₹<amount> to <merchant> was successful.” and the status switches to success.

- Backend logs (in the backend terminal):
  - Prints the incoming confirm request and a `SUCCESS` or `FAILED` line with a reference like `REF########`.
