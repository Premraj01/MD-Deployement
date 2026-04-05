# Fleet Management System — Project Flow Document

---

## What Is This System?

This is a **Fleet Management System** built to help an organization manage its vehicles and drivers. It has two parts that work together:

1. **Admin Web Dashboard** — A browser-based portal where the admin (manager/operator) manages everything: cars, drivers, trips, expenses, fuel, and maintenance.
2. **Driver Mobile App** — A separate mobile application (your other app) where drivers log in and submit their daily trip logs and expense claims.

Both parts talk to the same backend server and the same database, so data flows seamlessly between them.

---

## Who Are the Users?

| User | Where They Work | What They Do |
|---|---|---|
| Admin | Web Dashboard (browser) | Manages cars, drivers, approves trips and expenses |
| Driver | Mobile App | Logs trips, submits expenses |

---

## The Five Core Building Blocks

### 1. Admin Account
The admin account is protected by a mobile number and a password. Only users marked as "admin" in the system can log into the web dashboard. The admin is the central authority who controls everything.

### 2. Driver Profile
Each driver has a profile that includes their name, photo, mobile number, date of birth, designation, driving licence number, licence image, password (for mobile app login), and current status (active/inactive). A driver can be assigned to one car at a time.

### 3. Car Profile
Each car has a rich profile: name, registration number, photo, and a full set of legal documents — RC (Registration Certificate), PUC (Pollution Under Control certificate), Insurance, and Fitness Certificate — all with their numbers, images, and validity dates. The car also tracks its odometer readings, fuel history, and maintenance history.

### 4. Journey (Trip Log)
A journey record captures a single trip: the date, time, starting odometer reading, ending odometer reading, starting location, ending location, the driver who drove it, and the car used. Every journey starts with a "pending" status and must be approved or rejected by the admin.

### 5. Expense Claim
An expense is any cost a driver incurs (other than fuel) — such as toll, parking, or travel. The driver submits the expense type, amount, a receipt image, and a remark. Like journeys, expenses start as "pending" and need admin approval.

---

## End-to-End Flow

### Step 1 — Admin Sets Up Cars
The admin logs into the web dashboard and adds each vehicle to the system. This includes uploading all the vehicle's legal documents (RC book, insurance paper, PUC certificate, fitness certificate) as images along with their expiry dates.

Once a car is added, it is marked as **free** (available to be assigned to a driver).

### Step 2 — Admin Registers Drivers
The admin adds each driver by filling in their personal details, uploading their photo and licence image, and creating a mobile number + password combination. This mobile number and password is what the driver uses to log into the mobile app.

At the time of registration, the admin can optionally assign a car to the driver. When a car is assigned, its status automatically changes to **busy** (no longer available for other drivers).

### Step 3 — Driver Logs In on the Mobile App
The driver opens the mobile app, enters their mobile number and password (set by the admin), and logs in. The app uses a secure token (JWT) to keep the driver logged in.

### Step 4 — Driver Submits a Trip
After completing a trip, the driver opens the app and submits a journey log. They enter:
- The date and time of the trip
- The odometer reading at the start of the trip
- The odometer reading at the end of the trip
- The starting location and ending location
- Any remarks

The trip is saved in the system with a **pending** status. The car's monthly odometer reading is also updated to reflect the distance covered.

### Step 5 — Driver Submits an Expense (if any)
If the driver had any additional expense during or after the trip (such as toll, parking fees), they submit an expense claim in the app. They upload a receipt image, enter the amount, expense type, and a remark.

The expense is also saved with a **pending** status.

### Step 6 — Admin Reviews Trips on the Dashboard
The admin logs into the web dashboard and sees all pending journey submissions from all drivers. For each trip, the admin can see the driver's details, the car used, the route, and the odometer readings.

The admin then either **accepts** or **rejects** the trip.

- If **accepted**: The driver's monthly trip distance counter is updated. The system adds together all the accepted trip distances for that driver to show the total kilometers driven this month.
- If **rejected**: The trip is marked as rejected. It does not count toward the driver's monthly reading.

### Step 7 — Admin Reviews Expenses
Similarly, the admin reviews all pending expense claims. Each claim shows the driver's details, expense type, amount, and the uploaded receipt image.

The admin accepts or rejects the expense claim. The admin can also tag an expense with a department name for internal accounting purposes.

### Step 8 — Admin Logs Fuel Fill-Ups
The admin (or a person responsible for the fleet) logs each time a vehicle is refuelled. This includes:
- The date and time of the fill-up
- The odometer reading at the time
- The quantity of fuel added
- The total amount paid
- Images of the odometer and the fuel receipt

This creates a complete fuel history for each car, making it easy to calculate mileage and monitor fuel efficiency over time.

### Step 9 — Admin Logs Car Maintenance
Whenever a car goes in for servicing or repair, the admin logs the maintenance record. This includes:
- The service date and odometer reading at the time
- The name of the servicing centre
- Invoice number and payment mode
- A breakdown of all maintenance items done (e.g. oil change, tyre replacement), each with a quantity and cost
- GST amounts (CGST and SGST) and total bill amount

This builds a complete service history for each vehicle.

---

## Monthly Reading Reset (Automatic)

Every day at 8 PM, the system automatically checks each driver's records. If more than 30 days have passed since the driver's trip reading was last reset, the system resets their monthly trip distance counter back to zero. This gives the admin a clean monthly view of how much each driver has driven.

---

## Image and Document Storage

All uploaded images — driver photos, licence images, car document scans, fuel receipts, maintenance images, and expense receipts — are stored securely on **Amazon S3** (cloud storage). Only the link (URL) to each image is saved in the database, keeping the database lean.

---

## Security

- The admin logs in via the web dashboard using their mobile number and password.
- Drivers log in via the mobile app using the credentials set by the admin.
- After login, a **JWT (JSON Web Token)** is issued to the user. Every subsequent request to the server includes this token to prove the user is authenticated.
- API routes that manage drivers, journeys, and expenses are protected — they cannot be accessed without a valid token.

---

## Summary of Data Flow (Simple View)

```
Driver Mobile App
        |
        |  (submits trip / expense)
        v
   Backend Server  <------->  MongoDB Database
        |                          |
        |  (admin reviews)         |  (all data stored here)
        v                          |
  Admin Web Dashboard  -----------+
        |
        |  (manages cars, drivers, approves/rejects)
        v
    AWS S3 (all document & receipt images stored here)
```

