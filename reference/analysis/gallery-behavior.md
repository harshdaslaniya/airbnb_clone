# Gallery & Listing Header Verification Matrix

This document provides the exhaustive inspection and comparison matrix between the reference website (`https://airbnb-clone-umber-two.vercel.app/`) and the local clone (`http://localhost:5173/`).

---

## Part A: Save / Heart Icon Properties (Unsaved vs Saved)

| Property | Reference Unsaved | Local Unsaved | Reference Saved | Local Saved | Match |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Button Width** | `75.00px` | `75.00px` | `83.93px` | `83.93px` | **PASS** |
| **Button Height** | `34.40px` | `34.40px` | `34.40px` | `34.40px` | **PASS** |
| **SVG Width** | `16.00px` | `16.00px` | `16.00px` | `16.00px` | **PASS** |
| **SVG Height** | `16.00px` | `16.00px` | `16.00px` | `16.00px` | **PASS** |
| **SVG ViewBox** | `0 0 32 32` | `0 0 32 32` | `0 0 32 32` | `0 0 32 32` | **PASS** |
| **Stroke Width** | `2` | `2` | None | None | **PASS** |
| **Fill Style** | `none` | `none` | `currentColor` (`#ff385c`) | `currentColor` (`#ff385c`) | **PASS** |
| **Path Count** | `1` | `1` | `1` | `1` | **PASS** |
| **SVG Path D** | `m15.9998 28.6668...` | `m15.9998 28.6668...` | `M16 28C7 22 3 16 3...` | `M16 28C7 22 3 16 3...` | **PASS** |

*Note*: In Saved state, the button text changes from `"Save"` to `"Saved"`, expanding button width from `75px` to `83.93px`, and swaps the outline heart SVG path for the solid filled heart path (`M16 28C7 22 3 16 3 10.5A6.5 6.5 0 0 1 16 8a6.5 6.5 0 0 1 13 2.5C29 16 25 22 16 28z`), matching reference site behavior 1:1.

---

## Part B: Typography Inspection Across Small Viewports

Font Loaded Status (`document.fonts.check('16px "Airbnb Cereal VF"')`): `true` (Both Reference & Local)

| Element | Viewport Width | Ref Font | Local Font | Ref Size | Local Size | Ref Weight | Local Weight | Ref Line Height | Local Line Height | Match |
| :--- | :---: | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Title** | `768px` | `Airbnb Cereal VF` | `Airbnb Cereal VF` | `26px` | `26px` | `500` | `500` | `30px` | `30px` | **PASS** |
| **Title** | `743px` | `Airbnb Cereal VF` | `Airbnb Cereal VF` | `26px` | `26px` | `500` | `500` | `30px` | `30px` | **PASS** |
| **Title** | `600px` | `Airbnb Cereal VF` | `Airbnb Cereal VF` | `26px` | `26px` | `500` | `500` | `30px` | `30px` | **PASS** |
| **Title** | `390px` | `Airbnb Cereal VF` | `Airbnb Cereal VF` | `26px` | `26px` | `500` | `500` | `30px` | `30px` | **PASS** |
| **Share** | `768px` | `Airbnb Cereal VF` | `Airbnb Cereal VF` | `14px` | `14px` | `500` | `500` | `18px` | `18px` | **PASS** |
| **Share** | `390px` | `Airbnb Cereal VF` | `Airbnb Cereal VF` | `14px` | `14px` | `500` | `500` | `18px` | `18px` | **PASS** |
| **Save** | `768px` | `Airbnb Cereal VF` | `Airbnb Cereal VF` | `14px` | `14px` | `500` | `500` | `18px` | `18px` | **PASS** |
| **Save** | `390px` | `Airbnb Cereal VF` | `Airbnb Cereal VF` | `14px` | `14px` | `500` | `500` | `18px` | `18px` | **PASS** |

---

## Toast Notification Behavior
- **Share Click**: Triggers toast `#_HALoyX` with text `"Share options"`.
- **Save Click (Unsaved → Saved)**: Triggers toast `#_HALoyX` with text `"Saved to wishlist"`.
- **Save Click (Saved → Unsaved)**: Triggers toast `#_HALoyX` with text `"Removed from wishlist"`.
