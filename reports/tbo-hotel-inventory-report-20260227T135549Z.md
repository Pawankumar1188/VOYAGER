# TBO Hotel Inventory State-Wise Scan Report

## Scan Metadata
- Scan time (UTC): 2026-02-27T13:55:49Z
- Country code: `IN`
- Base URL: `http://api.tbotechnology.in/TBOHolidays_HotelAPI`
- Username used: `hackathontest`
- Password used: `[redacted]`
- States/UT targeted: **36**
- Search windows (days from scan date): `[7, 30, 60]`
- Nights per search: `3`

## Outcome
- States with non-empty live inventory: **0**
- States with empty inventory only: **36**

### Non-Empty States
- None (all scanned states returned empty inventory for tested windows).

## Interpretation
- Credentials and static-data calls can still work while `Search` returns empty inventory. This usually indicates entitlement/contracting/rate availability constraints at supplier/account level.

## Machine-Readable Details
- Full per-state attempts are available in the paired JSON file.
