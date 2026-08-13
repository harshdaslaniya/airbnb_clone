# 768px Viewport Scroll Behavior Analysis & Verification

This document analyzes and compares the page scroll behavior at the `768 × 1024` viewport between the reference website (`https://airbnb-clone-umber-two.vercel.app/`) and the local clone implementation (`http://localhost:5173/`).

---

## 1. Scroll Position Comparison Matrix (768 × 1024)

| scrollY (px) | Reference Header Position & State | Local Header Position & State | Visual Layout & Sticky Behavior | Match |
| :---: | :--- | :--- | :--- | :---: |
| **0** | `position: relative`, `height: 88px`, `rectTop: 0` | `position: relative`, `height: 88px`, `rectTop: 0` | Header visible at top, 5-photo hero gallery grid visible (`1120px` width) | **PASS** |
| **300** | `position: relative`, `rectTop: -300` | `position: relative`, `rectTop: -300` | Header scrolled off top naturally, hero gallery partially scrolled | **PASS** |
| **600** | `position: relative`, `rectTop: -600` | `position: relative`, `rectTop: -600` | Header completely hidden, listing content visible | **PASS** |
| **900** | `position: relative`, `rectTop: -900` | `position: relative`, `rectTop: -900` | Standard natural page scroll, no floating/sticky header injected | **PASS** |
| **1200** | `position: relative`, `rectTop: -1200` | `position: relative`, `rectTop: -1200` | Standard natural page scroll | **PASS** |
| **1500** | `position: relative`, `rectTop: -1500` | `position: relative`, `rectTop: -1500` | Standard natural page scroll | **PASS** |
| **2000** | `position: relative`, `rectTop: -2000` | `position: relative`, `rectTop: -2000` | Standard natural page scroll | **PASS** |
| **2500** | `position: relative`, `rectTop: -2500` | `position: relative`, `rectTop: -2500` | Standard natural page scroll | **PASS** |
| **3000** | `position: relative`, `rectTop: -3000` | `position: relative`, `rectTop: -3000` | Standard natural page scroll | **PASS** |

---

## 2. Key Architectural Discoveries at 768px Viewport

1. **Header Positioning**:
   - The reference site header (`#siteHeader`) retains `position: relative; z-index: 50` at `768px`.
   - It does **NOT** switch to `position: fixed` or `position: sticky`. It scrolls off screen naturally as the user scrolls down.

2. **Hero Gallery Layout at 768px**:
   - `768px` is above the mobile breakpoint threshold (`743px`).
   - Therefore, the 768px viewport renders the full **5-photo desktop grid** (`_DPzomV`) with container padding `padding: 0 40px` (`@media (max-width: 1128px)`).
   - It does **NOT** collapse into the mobile single-photo 280px hero.

3. **No Unrequested Animations / Transformations**:
   - No floating header bars or sticky booking bars are introduced at `768px`, matching reference behavior exactly.
