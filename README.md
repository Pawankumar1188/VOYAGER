# Voyager — Smart Travel Search

A full-stack Next.js travel search app with TBO API integration.

## Tech Stack

- **Frontend**: Next.js 14 (App Router) + TypeScript + Tailwind CSS
- **UI**: Custom glass-morphism dark theme (matches original Figma design)
- **Backend**: Next.js API Routes
- **Travel Data**: TBO (Travel Boutique Online) API — Hotel Search via SOAP/XML
- **Query Parsing**: Natural language trip query parser (built-in)

---

## Setup

### 1. Install dependencies

```bash
npm install
# or
pnpm install
```

### 2. Configure environment

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
# TBO API Credentials
# Get these from TBO after B2B registration at https://www.tbo.com
TBO_USERNAME=your_tbo_username
TBO_PASSWORD=your_tbo_password
TBO_HOTEL_API_URL=http://api.tbotechnology.in/HotelAPI_V7/HotelService.svc

# Set to "false" to use real TBO API (requires valid credentials)
USE_MOCK_DATA=true
```

### 3. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Pages

| Route | Description |
|---|---|
| `/` | Minimalistic homepage — logo + search bar |
| `/search?q=...` | Full results dashboard — 4 columns (Commute, Stay, Activities, Dine) |

---

## API Routes

| Endpoint | Description |
|---|---|
| `GET /api/search?q=...` | Fetch all travel data (hotels + flights + activities + restaurants) in parallel |
| `GET /api/hotels?q=...` | Fetch TBO hotels for a destination |
| `GET /api/flights?q=...` | Fetch flight data |

---

## TBO API Integration

### Hotel Search (SOAP/XML)

TBO uses a SOAP-based XML API:

- **Endpoint**: `http://api.tbotechnology.in/HotelAPI_V7/HotelService.svc`
- **Method**: `HotelSearch`
- **Auth**: Username + Password in SOAP header
- **Docs**: https://api.tbotechnology.in/AIS_Hotelsearch.aspx

```xml
<soap:Envelope xmlns:soap="..." xmlns:hot="http://TekTravel/HotelBookingApi">
  <soap:Header>
    <hot:Credentials UserName="YOUR_USER" Password="YOUR_PASS" />
    ...
  </soap:Header>
  <soap:Body>
    <hot:HotelSearchRequest>
      <hot:CityName>Goa</hot:CityName>
      <hot:CheckInDate>2026-03-15</hot:CheckInDate>
      ...
    </hot:HotelSearchRequest>
  </soap:Body>
</soap:Envelope>
```

### Getting TBO Credentials

1. Register at https://www.tbo.com as a B2B travel partner
2. Contact TBO sales to get API credentials
3. Add credentials to `.env.local`
4. Set `USE_MOCK_DATA=false`

### Mock Data Mode

By default (`USE_MOCK_DATA=true`), the app uses realistic mock data so you can demo it without TBO credentials. The mock data simulates hotel names, flight details, activities, and restaurants based on the destination.

---

## Features

- **Natural Language Search**: "Delhi to Goa 5 days couple trip" is automatically parsed
- **4-Column Results Dashboard**: Commute | Stay | Activities | Dine
- **Smart Filters Sidebar**: Budget, duration, traveller type, vibe, amenities
- **Loading Skeletons**: Smooth loading states
- **Responsive**: Filters collapse on mobile
- **TBO SOAP Integration**: Real hotel search with fallback to mock data

---

## Project Structure

```
voyager/
├── app/
│   ├── api/
│   │   ├── search/route.ts      ← Main search API (hotels + flights + more)
│   │   ├── hotels/route.ts      ← TBO hotel search endpoint
│   │   └── flights/route.ts     ← Flight search endpoint
│   ├── search/
│   │   └── page.tsx             ← Results page with 4 columns
│   ├── layout.tsx
│   ├── page.tsx                 ← Minimalistic homepage
│   └── globals.css
├── components/
│   ├── search-bar.tsx           ← Search input with navigation
│   ├── smart-filters.tsx        ← Right-sidebar filters
│   └── columns/
│       ├── commute-column.tsx   ← Flights & trains
│       ├── stay-column.tsx      ← Hotels (TBO data)
│       ├── activities-column.tsx
│       └── dine-column.tsx
├── lib/
│   ├── tbo-api.ts              ← TBO SOAP API client + mock data
│   ├── query-parser.ts         ← Natural language query parser
│   └── utils.ts
├── .env.example
└── README.md
```
