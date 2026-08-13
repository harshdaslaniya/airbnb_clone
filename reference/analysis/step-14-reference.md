# Step 14 Reference Analysis — Reviews Section

## 1. Overview
The Reviews section (`section#reviews._WNEjqG`) is mounted as the first child of `<div id="wideSections" className="_SPYgTj">` below the main 2-column layout container (`._lhKJir`). It spans the full maximum content container width (`1120px` inside `._zcNtKV`).

---

## 2. Component Breakdown & Data

### A. Guest Favourite Header Banner (`._mXHiZG`)
- **Rating Score**: `4.95` (`._acYbbH`, font-size `100px`, font-weight `500`, letter-spacing `-0.03em`).
- **Graphics**: Left laurel (`/assets/images/ui/laurel-left.png`) and Right laurel (`/assets/images/ui/laurel-right.png`) flanking the score (`height: 110px`).
- **Title**: `Guest favourite` (`._MJJFdY`, font-size `22px`, font-weight `500`).
- **Description**: `This home is a guest favourite based on ratings, reviews and reliability` (`._dVnTwq`, font-size `15px`, max-width `420px`, line-height `1.35`).
- **Button**: `How reviews work` (`._cOOOjN`, font-size `14px`, text-decoration `underline`). Inert in reference.

### B. Rating Summary & Category Ratings (`._AiEzWi`)
- **Layout Grid**: `grid-template-columns: 1.4fr repeat(6, 1fr)` (Desktop >1128px), `grid-template-columns: 1fr 1fr` (Tablet <=1128px).
- **Overall Rating Distribution**:
  - `5`: `95%`
  - `4`: `5%`
  - `3`: `0%`
  - `2`: `0%`
  - `1`: `0%`
  - Bar track: `height: 4px; background: var(--line-soft); border-radius: 2px`.
  - Bar fill: `background: #222222`.
- **6 Subcategory Cards**:
  1. Cleanliness (`5.0`): SVG broom/spray
  2. Accuracy (`5.0`): SVG checkmark circle
  3. Check-in (`5.0`): SVG keyhole
  4. Communication (`5.0`): SVG speech bubble (stroke-width: 2, fill: none)
  5. Location (`4.8`): SVG map
  6. Value (`4.8`): SVG tag

### C. Review Filter Chips (`._rDgNVk`)
- **Layout**: Horizontal flex scroll container with `gap: 12px` and hidden scrollbars.
- **Chips**:
  - Comfort (6)
  - Accuracy (5)
  - Hot tub (5)
  - Condition (4)
  - Hospitality (8)
  - Cleanliness (4)
  - Amenities (2)
  - Decor (2)
  - Indoor spaces (2)
  - Location (2)
- **Chip Geometry**: Height `48px` (`padding: 13px 18px 13px 14px`), border `1px solid var(--line)`, radius `16px`, background `#ffffff`, hover background `var(--grey100)`.

### D. Review Cards (`._RRsDBp`)
- **Grid Layout**: `grid-template-columns: 1fr 1fr`, gap `48px 80px` on desktop; `1fr` on tablet/mobile.
- **Cards (6 visible)**:
  1. **Amit**: "2 months on Airbnb", "1 week ago", 5 stars. Letter avatar "A" (`background: rgb(247, 237, 226); color: rgb(193, 133, 42)`).
  2. **Aheesh**: "3 years on Airbnb", "2 weeks ago", 5 stars. Avatar `/assets/images/avatars/rev1.jpeg`. Expandable comment.
  3. **Samiksha**: "8 months on Airbnb", "May 2026", 5 stars. Avatar `/assets/images/avatars/rev2.jpeg`.
  4. **Vedant**: "4 years on Airbnb", "May 2026", 5 stars. Letter avatar "V" (`background: rgb(239, 234, 247); color: rgb(139, 111, 196)`). Expandable comment.
  5. **Vaibhav S**: "3 years on Airbnb", "May 2026", 5 stars. Avatar `/assets/images/avatars/rev3.jpeg`.
  6. **Mohd**: "5 years on Airbnb", "May 2026", 5 stars. Avatar `/assets/images/avatars/rev4.jpeg`.
- **Text Truncation**: Line-clamp 4 (`._CfRTjD._kfKUOt`) with `Show more` button (`._lQlyVc`) toggling to full text and `Show less`.

### E. Show All 19 Reviews Button (`._XZuuKk`)
- **Geometry**: Border `1px solid #222222`, radius `12px`, padding `13px 23px`, font-size `16px`, font-weight `500`. Hover background `var(--grey100)`, active scale `0.98`.
- **Interaction**: Inert on reference site (matches reference behavior).
