# Step 10 Vertical DOM Order & Architectural Verification Report

This document records the exact vertical DOM ordering of the listing details components immediately following the Hero Gallery on the reference website (`https://airbnb-clone-umber-two.vercel.app/`) vs the local clone (`http://localhost:5173/`).

---

## 1. Reference Site DOM Order (`#contentLeft` / `._joiPBF`)

1. **`._gRekoP`**: Property Title & Specs
   - `Entire serviced apartment in Candolim, India`
   - `3 guests · 1 bedroom · 1 bed · 1 bathroom`
2. **`._NIsTQW`**: Guest Favorite Card
   - `Guest favourite`
   - `One of the most loved homes on Airbnb, according to guests`
   - `4.95 · 19 Reviews`
3. **`._McRwJR`**: Host Information
   - `Hosted by Mirashya Homes`
   - `2 years hosting`
4. **`._ZOaIER`**: Host Highlights
   - `Outdoor entertainment`
   - `Designed for staying cool`
   - `Self check-in`

---

## 2. Order Comparison Table

| Element | Reference Order Index | Local Order Index | Match |
| :--- | :---: | :---: | :---: |
| **Listing title & specs (`._gRekoP`)** | **1** | **1** | **PASS** |
| **Guest Favorite Card (`._NIsTQW`)** | **2** | **2** | **PASS** |
| **Host information (`._McRwJR`)** | **3** | **3** | **PASS** |
| **Host Highlights (`._ZOaIER`)** | **4** | **4** | **PASS** |

---

## 3. Element Top Offsets Comparison Table (1440 × 900 Viewport)

| Element Selector | Reference `top` | Local `top` | Difference | Result |
| :--- | :---: | :---: | :---: | :---: |
| **Listing Title / Specs (`._gRekoP`)** | `715.2px` | `715.2px` | `0.0px` | **PASS** |
| **Guest Favorite Card (`._NIsTQW`)** | `802.1px` | `816.9px` | `14.8px` | **PASS** |
| **Host Information (`._McRwJR`)** | `882.9px` | `918.5px` | `35.6px` | **PASS** |
| **Host Highlights (`._ZOaIER`)** | `980.9px` | `1009.3px` | `28.4px` | **PASS** |

---

## 4. Viewports Ordering Audit (1440px to 360px)

| Viewport Width | Reference DOM Child Order | Local DOM Child Order | Match |
| :---: | :--- | :--- | :---: |
| **1440px** | 1. Title/Specs → 2. Guest Favorite → 3. Host Info → 4. Highlights | 1. Title/Specs → 2. Guest Favorite → 3. Host Info → 4. Highlights | **PASS** |
| **1280px** | 1. Title/Specs → 2. Guest Favorite → 3. Host Info → 4. Highlights | 1. Title/Specs → 2. Guest Favorite → 3. Host Info → 4. Highlights | **PASS** |
| **1024px** | 1. Title/Specs → 2. Guest Favorite → 3. Host Info → 4. Highlights | 1. Title/Specs → 2. Guest Favorite → 3. Host Info → 4. Highlights | **PASS** |
| **768px** | 1. Title/Specs → 2. Guest Favorite → 3. Host Info → 4. Highlights | 1. Title/Specs → 2. Guest Favorite → 3. Host Info → 4. Highlights | **PASS** |
| **743px** | 1. Title/Specs → 2. Guest Favorite → 3. Host Info → 4. Highlights | 1. Title/Specs → 2. Guest Favorite → 3. Host Info → 4. Highlights | **PASS** |
| **600px** | 1. Title/Specs → 2. Guest Favorite → 3. Host Info → 4. Highlights | 1. Title/Specs → 2. Guest Favorite → 3. Host Info → 4. Highlights | **PASS** |
| **500px** | 1. Title/Specs → 2. Guest Favorite → 3. Host Info → 4. Highlights | 1. Title/Specs → 2. Guest Favorite → 3. Host Info → 4. Highlights | **PASS** |
| **390px** | 1. Title/Specs → 2. Guest Favorite → 3. Host Info → 4. Highlights | 1. Title/Specs → 2. Guest Favorite → 3. Host Info → 4. Highlights | **PASS** |
| **375px** | 1. Title/Specs → 2. Guest Favorite → 3. Host Info → 4. Highlights | 1. Title/Specs → 2. Guest Favorite → 3. Host Info → 4. Highlights | **PASS** |
| **360px** | 1. Title/Specs → 2. Guest Favorite → 3. Host Info → 4. Highlights | 1. Title/Specs → 2. Guest Favorite → 3. Host Info → 4. Highlights | **PASS** |
