# Reference Analysis

## 1. Reference Information

* **URL**: `https://airbnb-clone-umber-two.vercel.app/`
* **Page Title**: `Romantic Jacuzzi 1BHK Candolim | Mirashya UG10 - Serviced apartments for Rent in Candolim, Goa, India - Airbnb`
* **Desktop Viewport Measured**: 1536 × 730 px (Default), 1440 × 900 px (Standard Desktop), 1280 × 800 px (Small Desktop), 768 × 1024 px (Tablet), 390 × 844 px (Mobile)
* **Document Dimensions**: Width = 1521px (scroll bar excluded), Height = 6256px
* **Verification Status**: **VERIFIED** (Directly inspected and measured via Chrome DevTools MCP on live rendered tab).

---

## 2. Page Structure

The rendered DOM follows a semantic landmark structure:

```text
document
├── header#siteHeader._Ugwssa
│   └── div._HaGluF (Logo, Search Pill, Host/User Navigation)
├── div#floatingHeader._JXzroy (Sticky navigation header on scroll)
│   └── nav._hCwPJL (Photos, Amenities, Reviews, Location links + Price & Reserve CTA)
├── main#main
│   ├── section#photos._DbxOEt (Title, Share button, Save button)
│   ├── section#_Zndiww._Zndiww (5-Photo Hero Grid + "Show all photos" button)
│   └── div._lhKJir (Main 2-Column Content Area)
│       ├── div._joiPBF (Left Column: Primary Listing Content)
│       │   ├── section[Overview] (Host info, Guest count, Bedroom specs, Guest Favorite badge)
│       │   ├── section[Highlights] (Host features: Superhost, Great location, Free parking)
│       │   ├── section[Description] (Property text description with "Show more" button)
│       │   ├── section[Where you'll sleep] (Bedroom photo card)
│       │   ├── section#amenities (What this place offers grid + "Show all 50 amenities" button)
│       │   ├── section#calendar (Datepicker calendar widget, 2 months grid, "Clear dates" button)
│       │   ├── section#reviews (Rating score card, subcategory rating bars, 2-column reviews grid + "Show all 19 reviews" button)
│       │   ├── section#location (Map card, neighborhood text)
│       │   ├── section#host (Host profile card, bio, "Message host" button)
│       │   └── section#policies (Things to know: House rules, Safety, Cancellation policy)
│       └── aside._iJTxKe (Right Column: Sticky Booking Widget)
│           └── div._bUsxCi#bookingSticky
│               ├── div._bJChEA (Discount promo pill: 10% off)
│               └── div._ehfyuX (Price per night, Check-in/Checkout inputs, Guest selector, Reserve button)
├── section[More stays nearby] (Horizontal scrolling carousel of nearby property cards)
├── footer (Copyright, language/currency selectors, sitemap links)
└── div#modals
    ├── div._KpcKWX (Scrollable Photo Tour Modal: ?modal=PHOTO_TOUR_SCROLLABLE)
    ├── div._zFbfbh (Full-screen Lightbox Image Viewer: ?modal=PHOTO_TOUR_SCROLLABLE&modalItem=1000)
    └── div._yBjuYG (All Amenities Modal)
```

---

## 3. DOM Structure

| LandMark / Section | HTML Element | CSS Selector / Class | Accessible Role | Accessible Name | Children / Structure |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Site Header** | `<header>` | `#siteHeader._Ugwssa` | `banner` / `header` | None | `div._HaGluF` grid (3 columns: Logo, Search, Nav) |
| **Search Pill** | `<div>` | `._EnWgNg` | `search` | `Search` | 3 `<button>`s (`Anywhere`, `Anytime`, `Add guests`) + Search Icon |
| **Header Nav** | `<nav>` | `._PTMeKT` | `navigation` | None | "Become a host", Globe button, User menu button |
| **Sticky Header** | `<div>` | `#floatingHeader._JXzroy` | `navigation` | `Listing sections` | Quick jump links + compact price/reserve button |
| **Main Container** | `<main>` | `#main` | `main` | None | Wraps title section, hero gallery, 2-column content |
| **Listing Title** | `<h1>` | `._WQsVLm` | `heading` (L1) | Title text | "Romantic Jacuzzi 1BHK Candolim \| Mirashya UG10" |
| **Action Buttons** | `<button>` | `#shareBtn._EmrQRK`, `#saveBtn._EmrQRK` | `button` | `Share`, `Save` | Icon + Text ("Share", "Save") |
| **Photo Gallery Grid** | `<section>` | `#_Zndiww._Zndiww` | `region` | `Photos of this place` | `div._DPzomV` (5 button targets) + `#showAllPhotos` |
| **Left Details Column**| `<div>` | `._joiPBF` | `region` | None | Stacked listing content sections |
| **Sticky Sidebar** | `<aside>` | `._iJTxKe` | `complementary` | None | `div#bookingSticky._bUsxCi` |
| **Booking Card** | `<div>` | `._ehfyuX` | `region` | None | Price header, Date box (`._GLDaPq`), Guest selector, Reserve button |
| **Reserve Button** | `<button>` | `#reserveBtn._NhmiWB._YkNyTO` | `button` | `Reserve` | Text "Reserve" with gradient background |
| **Amenities Modal** | `<div>` | `._yBjuYG` | `dialog` | `What this place offers` | Close button, scrollable categorized list |
| **Photo Tour Modal** | `<div>` | `._KpcKWX` | `dialog` | `Photo tour` | Header bar with back button, sticky cat tabs, photo grid |
| **Lightbox Modal** | `<div>` | `._zFbfbh` | `dialog` | `Image viewer` | Grid view button, Close button, Prev/Next arrows, Image |

---

## 4. Component Architecture

```text
App
├── Header
│   ├── Logo
│   ├── SearchBar (Pills: Anywhere | Anytime | Add guests)
│   └── UserMenu (Become a host, LanguageGlobe, UserProfileButton)
├── StickyHeaderNav (Appears on scroll past hero gallery)
│   ├── SectionLinks (Photos, Amenities, Reviews, Location)
│   └── CompactBookingCTA (Rating/Price summary + Reserve Button)
├── ListingHeader
│   ├── ListingTitle (H1)
│   └── HeaderActions (ShareButton, SaveButton)
├── HeroGallery
│   ├── MainGrid (5 Photo Layout - 1 Large Left, 4 Small Right)
│   └── ShowAllPhotosButton ("Show all photos" -> Opens PhotoTourModal)
├── ListingBody (2-Column Layout)
│   ├── ContentColumn
│   │   ├── HostOverview (Host Avatar, Guest Specs, Superhost Badge)
│   │   ├── GuestFavoriteCard (Laurel graphics, Rating score 4.91, Review count 19)
│   │   ├── HostHighlights (Key features list with icons)
│   │   ├── DescriptionSection (Truncated text + "Show more" button)
│   │   ├── SleepingArrangements (Bedroom card)
│   │   ├── AmenitiesSection (Grid of top amenities + "Show all 50 amenities" button)
│   │   ├── CalendarSection (Interactive 2-month date picker calendar)
│   │   ├── ReviewsSection (Overall rating breakdown, subcategories, user review cards)
│   │   ├── LocationSection (Interactive/Static Map preview + neighborhood text)
│   │   ├── HostProfileSection (Large host avatar, badges, detailed bio, "Message host")
│   │   └── PoliciesSection (Things to know: House rules, Safety, Cancellation)
│   └── BookingSidebar (Sticky Aside)
│       ├── DiscountBanner ("Get 10% off your next stay")
│       └── BookingCard
│           ├── PricingHeader (Nightly price + total)
│           ├── DatePickerInput (Check-in / Checkout split button)
│           ├── GuestSelectorInput (Guest count dropdown trigger)
│           ├── ReserveButton (Gradient background CTA)
│           └── ChargeNotice ("You won't be charged yet")
├── NearbyStaysCarousel (Horizontal scrollable property cards)
├── Footer (Links, Copyright, Currency/Language selector)
└── Modals
    ├── PhotoTourModal (?modal=PHOTO_TOUR_SCROLLABLE)
    ├── LightboxModal (?modal=PHOTO_TOUR_SCROLLABLE&modalItem=1000)
    └── AmenitiesModal (Full 50 amenities popup)
```

---

## 5. Layout Measurements

| Section / Component | Width | Height | Position / Display | Margin | Padding | Border / Radius | Shadow | Background |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Site Container** | `1280px` max | Auto | `margin: 0 auto` | `0 auto` | `0 80px` (desktop) | None | None | `#ffffff` |
| **Header (`._Ugwssa`)**| `100%` | `88px` | `position: relative; z-index: 50` | `0` | `0 80px` | `border-bottom: 1px solid #ebebeb` | None | `#ffffff` |
| **Sticky Header (`._JXzroy`)**| `100%` | `66px` | `position: fixed; top: 0; z-index: 45` | `0` | `0 80px` | `border-bottom: 1px solid #ebebeb` | None | `#ffffff` |
| **Hero Gallery (`._DPzomV`)**| `1120px` | `494px` | `display: grid; grid-template-columns: 35fr 17fr 17fr` | `0 0 48px` | `0` | `border-radius: 12px; overflow: hidden` | None | `#eeeeee` |
| **Main Layout Grid (`._lhKJir`)**| `1120px` | Auto | `display: grid; grid-template-columns: minmax(0, 1fr) 372px; gap: 0 96px` | `0` | `0` | None | None | Transparent |
| **Left Content Column (`._joiPBF`)**| `652px` | Auto | `min-width: 0` | `0` | `0` | None | None | Transparent |
| **Right Sidebar (`._iJTxKe`)**| `372px` | Auto | `position: relative; align-self: stretch` | `0` | `0` | None | None | Transparent |
| **Sticky Booking Widget (`._bUsxCi`)**| `372px` | Auto | `position: sticky; top: 100px` | `0` | `0` | None | None | Transparent |
| **Booking Card (`._ehfyuX`)**| `372px` | Auto | Block | `0` | `22px 24px 24px` | `border: 1px solid rgba(0,0,0,0.08); border-radius: 12px` | `0 6px 16px rgba(0,0,0,0.12)` | `#ffffff` |
| **Reserve Button (`#reserveBtn`)**| `322.4px` | `48px` | Block | `2px 0 0` | `0 24px` | `border: none; border-radius: 999px` | None | `linear-gradient(to right, #e61e4d, #e31c5f, #d70466)` |
| **Show All Photos Button** | `142.9px` | `31.6px` | `position: absolute; right: 24px; bottom: 24px` | `0` | `7px 15px` | `border: 1px solid #222222; border-radius: 8px` | `0 2px 8px rgba(0,0,0,0.15)` | `#ffffff` |
| **Amenities Modal (`._mdAcnz`)**| `780px` max | `calc(100vh - 96px)` | `display: flex; flex-direction: column` | Auto | `0 48px 48px` | `border-radius: 12px` | None | `#ffffff` |

---

## 6. Typography

* **Custom Font**: Loaded via `@font-face`: `Airbnb Cereal VF` (`/assets/fonts/AirbnbCerealVF.woff2`). Fallbacks: `Circular, -apple-system, BlinkMacSystemFont, "system-ui", Roboto, "Helvetica Neue", sans-serif`.

| Element | Font Family | Font Size | Font Weight | Line Height | Letter Spacing | Color |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Page Title (`H1`)** | `Airbnb Cereal VF` | `26px` | `500` (Medium) | `30px` | `normal` | `#222222` |
| **Section Heading (`H2`)**| `Airbnb Cereal VF` | `22px` | `500` (Medium) | `26px` | `normal` | `#222222` |
| **Sub Heading (`H3`)** | `Airbnb Cereal VF` | `18px` | `500` (Medium) | `22px` | `normal` | `#222222` |
| **Body Text (`P`, `SPAN`)**| `Airbnb Cereal VF` | `14px` / `16px` | `400` (Regular) | `1.43` / `1.5` | `normal` | `#222222` / `#6a6a6a` |
| **Muted Meta Text** | `Airbnb Cereal VF` | `14px` / `13px` | `400` (Regular) | `1.3` | `normal` | `#717171` (`--muted2`) |
| **Header Nav Links** | `Airbnb Cereal VF` | `14px` | `500` (Medium) | `1.2` | `normal` | `#222222` |
| **Search Pill Text** | `Airbnb Cereal VF` | `14px` | `500` (Medium) | `1.2` | `normal` | `#222222` |
| **Price Tag (`._AjpxES`)**| `Airbnb Cereal VF` | `22px` | `500` (Medium) | `1.2` | `normal` | `#222222` |
| **Primary CTA Button** | `Airbnb Cereal VF` | `16px` | `500` (Medium) | `1.0` | `normal` | `#ffffff` |
| **Secondary Button** | `Airbnb Cereal VF` | `14px` / `16px` | `500` (Medium) | `1.0` | `normal` | `#222222` |

---

## 7. Colors

| Color Token / Element | CSS Value | Hex / RGB Representation | Usage |
| :--- | :--- | :--- | :--- |
| **Primary Text (`--ink`)** | `#222222` | `rgb(34, 34, 34)` | Main body, headings, dark icons |
| **Muted Text (`--muted`)** | `#6a6a6a` | `rgb(106, 106, 106)` | Secondary labels, descriptions |
| **Secondary Muted (`--muted2`)**| `#717171` | `rgb(113, 113, 113)` | Meta information, ratings count |
| **Border Line (`--line`)** | `#dddddd` | `rgb(221, 221, 221)` | Standard inputs, card borders |
| **Soft Border Line (`--line-soft`)**| `#ebebeb` | `rgb(235, 235, 235)` | Section dividers, header bottom border |
| **Card Border (`--card-border`)**| `rgba(0,0,0,0.08)` | `rgba(0, 0, 0, 0.08)` | Booking card, image borders |
| **Brand Primary (`--rausch`)** | `#ff385c` | `rgb(255, 56, 92)` | Airbnb logo, active wishlist heart, badges |
| **Reserve Gradient (`--reserve`)**| `linear-gradient(to right, #e61e4d 0%, #e31c5f 50%, #d70466 100%)` | Gradient | Primary "Reserve" CTA button background |
| **Reserve Hover (`--reserve-hover`)**| `linear-gradient(to right, #d81b5f 0%, #c31a5b 50%, #bd0463 100%)` | Gradient | Hover state for "Reserve" CTA button |
| **Grey 100 (`--grey100`)** | `#f7f7f7` | `rgb(247, 247, 247)` | Hover background for light buttons |
| **Grey 200 (`--grey200`)** | `#f2f2f2` | `rgb(242, 242, 242)` | Icon button background, secondary chips |
| **Grey 300 (`--grey300`)** | `#ebebeb` | `rgb(235, 235, 235)` | Hover background for secondary buttons |
| **Modal Backdrop Overlay** | `rgba(0,0,0,0.5)` / `#00000080` | `rgba(0, 0, 0, 0.5)` | Dimmed background overlay behind modals |

---

## 8. Spacing

* **Container Padding**: `80px` left/right on Desktop (`> 1128px`), `40px` on Tablet (`<= 1128px`), `24px` on Mobile (`<= 743px`).
* **Section Padding**: `32px 0` for standard content sections (`._QZaLue`).
* **Grid Gaps**:
  * Hero photo gallery: `8px`
  * Main 2-column layout: `96px` column gap
  * Amenities 2-column grid: `16px 8px`
  * Reviews 2-column grid: `48px 80px`
  * Ratings subcategory grid: `0` (gap managed via column borders/paddings `0 24px`)
* **Button Paddings**:
  * Primary CTA: `0 24px` (height `48px`)
  * Outline Secondary Button: `13px 23px`
  * Share/Save Icon Buttons: `8px 10px`

---

## 9. Borders and Radius

| Element | Border Width & Style | Border Color | Border Radius |
| :--- | :--- | :--- | :--- |
| **Hero Photo Grid** | None (overflow clip) | None | `12px` |
| **Header** | `1px solid` | `#ebebeb` (`--line-soft`) | `0px` |
| **Search Bar Pill** | `1px solid` | `#dddddd` (`--line`) | `40px` |
| **Booking Card (`._ehfyuX`)**| `1px solid` | `rgba(0, 0, 0, 0.08)` | `12px` |
| **Booking Date Input Box** | `1px solid` | `#b0b0b0` | `8px` |
| **Reserve Button** | None | None | `999px` (Pill shape) |
| **Show All Photos Button** | `1px solid` | `#222222` | `8px` |
| **Show All Amenities Button**| `1px solid` | `#222222` | `12px` |
| **Host Profile Badge Card** | `1px solid` | `rgba(0, 0, 0, 0.08)` | `20px` |
| **Modals Container** | None | None | `12px` |

---

## 10. Shadows

| UI Element | Box Shadow Value | Usage |
| :--- | :--- | :--- |
| **Search Bar Default** | `0 1px 4px rgba(0,0,0,0.08)` / `0 1px 4px #00000014` | Top search bar pill rest state |
| **Search Bar Hover** | `0 2px 8px rgba(0,0,0,0.12)` / `0 2px 8px #0000001f` | Top search bar pill hover state |
| **Booking Card (`--shadow-card`)**| `0 6px 16px rgba(0,0,0,0.12)` | Sticky right sidebar booking card |
| **Show All Photos Button** | `0 2px 8px rgba(0,0,0,0.15)` | Floating photo gallery button shadow |
| **Map Pin Button** | `0 4px 12px rgba(0,0,0,0.3)` | Map location pin circle shadow |
| **Control Buttons (Zoom/Map)** | `0 2px 6px rgba(0,0,0,0.2)` | Floating map controls |

---

## 11. Images and Assets

### Asset Inventory

1. **Brand Logo**: SVG inline inside `<span class="_QEBUFh">` (Airbnb logo, color `#ff385c`, size `103px × 32px`).
2. **Hero Listing Photos** (5 main grid images):
   - Image 1 (Main Left): `/assets/images/2367476f-11c4-4a14-a7c6-267be62c1d59.jpeg` (Natural `1440 × 1080`, Rendered `560 × 494`, `object-fit: cover`)
   - Image 2 (Top Mid): `/assets/images/090d8b0b-b539-42c0-84f8-e1fb0cdf9a93.jpeg` (Natural `1440 × 1080`, Rendered `272 × 243`)
   - Image 3 (Top Right): `/assets/images/9be71047-fc52-438a-9270-75cb470f6752.jpeg` (Natural `1440 × 1080`, Rendered `272 × 243`)
   - Image 4 (Bottom Mid): `/assets/images/67c61c6f-6260-4809-9510-0360e58a345d.jpeg` (Natural `1440 × 1080`, Rendered `272 × 243`)
   - Image 5 (Bottom Right): `/assets/images/c904e1ab-a39d-4ef0-bdea-8c0bd16b9e3d.jpeg` (Natural `1440 × 808`, Rendered `272 × 243`)
3. **Avatars**:
   - Host Avatar: `/assets/images/avatars/host.jpeg` (Natural `240 × 240`, Rendered `46 × 46`, `border-radius: 50%`)
   - Reviewer Avatars: Various JPGs (`/assets/images/avatars/...`)
4. **Graphics & Badges**:
   - Discount Promo Tag: `/assets/images/ui/discount.svg` (`32 × 32`)
   - Guest Favorite Laurels: `/assets/images/ui/laurel-left.png` and `/assets/images/ui/laurel-right.png` (`72 × 110`)
   - Rating Subcategory Chips: `/assets/images/chips/comfort.png`, `accuracy.png`, `hot-tub.png`, etc. (`20 × 20`)

---

## 12. Interactive Components

| Component | Selector / Trigger | Initial State | Trigger Action | Result / Overlay State | Close Action |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Share Button** | `#shareBtn` | Flat button with share icon | Click | Copies page link & displays floating toast (`._HALoyX`) | Auto-dismisses toast after 3s |
| **Save / Wishlist** | `#saveBtn` | Outline heart icon + "Save" | Click | Toggles heart to solid `#ff385c` + "Saved" | Click again to unsave |
| **Photo Gallery** | `#showAllPhotos` | Floating button over grid | Click | Opens full-page scrollable Photo Tour modal (`?modal=PHOTO_TOUR_SCROLLABLE`) | Click `X` / Back button (`#tourBack`) or press `Escape` |
| **Image Lightbox** | Click photo in Tour | Photo in grid layout | Click | Opens full-screen dark Lightbox image slider (`modalItem=1000`) | Click `X` button (`#lbClose`) or press `Escape` |
| **Description** | `#descMore` | Truncated text (6 lines) | Click | Expands full description inline | N/A |
| **All Amenities** | `#showAmen` | Grid of top 10 amenities | Click | Opens modal popup with all 50 categorized amenities (`._yBjuYG`) | Click `X` button (`#amenClose`) or press `Escape` |
| **Booking Datepicker**| `._NdLgZo` (Check-in box) | Closed date fields | Click | Scrolls to & focuses interactive 2-month calendar section | Select 2 dates or click "Clear dates" |
| **Guest Picker** | `._FiFzqL` (Guests box) | Text "2 guests" | Click | Focuses/opens guest count selector dropdown | Click outside or select guests |
| **Reserve Button** | `#reserveBtn` | Gradient CTA button | Click | Submits reservation / triggers booking workflow | N/A |

---

## 13. Interaction Behavior

* **Photo Tour Modal Flow**:
  - Clicking "Show all photos" updates URL query param to `?modal=PHOTO_TOUR_SCROLLABLE`.
  - Body element gets class `._pINcte` (`overflow: hidden`).
  - Modal slides up from `translateY(28px)` to `translateY(0)` with CSS transition `opacity .3s cubic-bezier(.2,0,0,1)`.
  - Pressing `Escape` key fires close handler, restores body scrolling, and clears URL query param.

* **Lightbox Image View Flow**:
  - Clicking any image inside Photo Tour appends `&modalItem=1000` to query string.
  - Opens full-screen overlay (`._zFbfbh`) with dark backdrop.
  - Previous (`#lbPrev`) and Next (`#lbNext`) buttons cycle through photos with animation `lbFade .3s ease`.

---

## 14. Responsive Behavior

| Viewport Width | Layout Column Count | Hero Gallery Layout | Header & Navigation | Booking Widget |
| :--- | :--- | :--- | :--- | :--- |
| **Desktop Large (> 1128px)** | 2 Columns (`minmax(0,1fr) 372px`) | 5 Photo Grid (`35fr 17fr 17fr`) | Full header with search pill & host links | Sticky right sidebar card |
| **Desktop Small (1128px - 1280px)** | 2 Columns | 5 Photo Grid | Container padding reduces to `40px` | Sticky right sidebar card |
| **Tablet (744px - 1128px)** | 1 Column | 5 Photo Grid | Search pill & host menu hidden; compact nav | Sidebar hidden; fixed bottom reservation bar |
| **Mobile (< 743px)** | 1 Column | Single Main Photo (`280px` height) | Mobile header bar with back arrow & action icons | Fixed bottom bar: Price on left, Reserve button on right |

---

## 15. Scroll Behavior

1. **Header Sticky Transition**:
   - Header `#siteHeader` scrolls naturally with the page.
   - When scroll offset exceeds header height (~88px), floating nav bar `#floatingHeader._JXzroy` becomes active (`._fTQmRt`), sliding down (`transform: translateY(0)`).
2. **Booking Card Sticky Range**:
   - Sidebar `#bookingSticky` uses `position: sticky; top: 100px`.
   - Remains stuck in viewport while user scrolls through left column content (Overview, Amenities, Calendar, Reviews, Location, Host Profile).
   - Unsticks when reaching the bottom of the 2-column container `._lhKJir`.

---

## 16. Accessibility

* **Semantic Landmarks**: Uses `<header>`, `<nav>`, `<main>`, `<aside>`, `<section>`, `<footer>`, `<h1>`, `<h2>`, `<h3>`.
* **Keyboard Navigation**:
  - Focus ring styled explicitly via `body.kbd :focus-visible` (`outline: 2px solid #222222; outline-offset: 2px; border-radius: 6px`).
  - Skip to content link (`._DLLasj`) positioned off-screen (`left: -999px`), becomes visible on `Tab` focus (`left: 0`).
* **ARIA Attributes**:
  - `role="search"` on search pill.
  - `aria-label="Listing sections"` on sticky floating header nav.
  - `aria-label="Photos of this place"` on photo gallery section.
  - `role="dialog"` on all modal popups.

---

## 17. Design Tokens Summary

### Color Tokens
| Token Name | Hex Value | RGBA Equivalent | Purpose |
| :--- | :--- | :--- | :--- |
| `--ink` | `#222222` | `rgb(34, 34, 34)` | Main text color |
| `--muted` | `#6a6a6a` | `rgb(106, 106, 106)` | Primary muted text |
| `--muted2` | `#717171` | `rgb(113, 113, 113)` | Secondary muted text |
| `--line` | `#dddddd` | `rgb(221, 221, 221)` | Standard borders |
| `--line-soft` | `#ebebeb` | `rgb(235, 235, 235)` | Section divider lines |
| `--card-border` | N/A | `rgba(0, 0, 0, 0.08)` | Card container outline |
| `--rausch` | `#ff385c` | `rgb(255, 56, 92)` | Accent / Wishlist / Brand |
| `--grey100` | `#f7f7f7` | `rgb(247, 247, 247)` | Light gray background |
| `--grey200` | `#f2f2f2` | `rgb(242, 242, 242)` | Medium light gray |
| `--grey300` | `#ebebeb` | `rgb(235, 235, 235)` | Darker gray hover |

### Typography Tokens
| Token Name | Value | Purpose |
| :--- | :--- | :--- |
| `font-family` | `"Airbnb Cereal VF", Circular, -apple-system, BlinkMacSystemFont, Roboto, sans-serif` | Global font stack |
| `h1` | `size: 26px; weight: 500; line-height: 30px` | Listing Title |
| `h2` | `size: 22px; weight: 500; line-height: 26px` | Section Headings |
| `h3` | `size: 18px; weight: 500; line-height: 22px` | Card Subtitles |
| `body-default` | `size: 14px; weight: 400; line-height: 1.43` | Standard Body |
| `body-large` | `size: 16px; weight: 400; line-height: 1.5` | Description & Highlights |

### Radii Tokens
| Token | Value | Purpose |
| :--- | :--- | :--- |
| `radius-sm` | `4px` / `6px` | Small tags, focus rings |
| `radius-md` | `8px` | Buttons, photo grid items |
| `radius-lg` | `12px` | Gallery container, booking card, modals |
| `radius-xl` | `16px` | Guest favorite card, rating chips |
| `radius-full`| `999px` / `50%` | Primary CTA pills, user avatars, search bar |

---

## 18. Implementation Plan

### Phase 1: CSS Design System & Global Tokens
* Set up global CSS custom properties (`:root`) in `index.css` with exact colors, typography variables, radii, shadows, and breakpoints.
* Load custom font `@font-face` definition for `Airbnb Cereal VF` or provide exact fallbacks.

### Phase 2: Structural Layout & Navigation Components
* Build `Header` component with logo, search pill (`Anywhere | Anytime | Add guests`), and host menu.
* Implement `StickyHeaderNav` triggered by scroll position.

### Phase 3: Hero Gallery & Lightbox
* Construct 5-photo responsive grid (`HeroGallery`).
* Implement `PhotoTourModal` (`?modal=PHOTO_TOUR_SCROLLABLE`) and `LightboxModal` image viewer.

### Phase 4: Main Content Column & Listing Details
* Build listing info header, guest specs, and `GuestFavoriteCard`.
* Implement expandable `DescriptionSection`, `AmenitiesSection` (with popup modal), and interactive `CalendarSection`.

### Phase 5: Sticky Booking Widget
* Construct `BookingCard` with nightly price, datepicker input fields, guest selector, and gradient `Reserve` CTA.
* Enforce sticky behavior on desktop viewport.

### Phase 6: Reviews, Host Profile, Map & Footer
* Build rating breakdown grid and individual review cards.
* Construct `HostProfileSection`, location map section, and `Footer`.

### Phase 7: Responsive Polish & Keyboard Accessibility
* Enforce mobile bottom reservation bar for viewports `< 743px`.
* Add focus ring styles (`body.kbd :focus-visible`) and complete keyboard navigation (`Escape`, `Tab`, `Enter`).

---

## 19. Remaining Unknowns

* **VERIFIED**: All computed styles, layout dimensions, colors, typography, DOM structure, CSS variables, modal states, asset URLs, responsive breakpoints, and scroll interactions have been directly measured and verified via live Chrome DevTools inspection.
* **NO REMAINING UNKNOWNS**.
