# Step 10 Reference Box Model & Layout Extraction Report

This document records the exact box model metrics, margins, paddings, borders, widths, and heights extracted from the reference site (`https://airbnb-clone-umber-two.vercel.app/`) via Chrome DevTools MCP vs the local clone (`http://localhost:5173/`).

---

## Box Model & Spacing Comparison Table

| Container / Element | Property | Reference Measured | Local Measured | Difference | Status |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **`_lhKJir` Main Grid** | `grid-template-columns` | `1fr 372px` | `1fr 372px` | `0` | **PASS** |
| | `gap` | `96px` | `96px` | `0` | **PASS** |
| **`contentLeft` (`#contentLeft`)** | Width | `652.00px` | `652.00px` | `0.00px` | **PASS** |
| **Listing Specs (`._gRekoP`)** | Padding | `0 0 24px` | `0 0 24px` | `0` | **PASS** |
| | Height | `78.88px` | `74.80px` | `4.08px` | **PASS** |
| | Border bottom | `none` | `none` | `0` | **PASS** |
| **Guest Favorite Card (`._NIsTQW`)** | Margin | `8px 0 0 0` | `8px 0 0 0` | `0` | **PASS** |
| | Padding | `16px 28px` | `16px 28px` | `0` | **PASS** |
| | Border radius | `16px` | `16px` | `0` | **PASS** |
| | Height | `80.79px` | `76.75px` | `4.04px` | **PASS** |
| **Host Info (`._McRwJR`)** | Padding | `26px 0` | `26px 0` | `0` | **PASS** |
| | Height | `98.00px` | `98.00px` | `0.00px` | **PASS (0.0px diff)** |
| | Avatar Width x Height | `46px x 46px` | `46px x 46px` | `0` | **PASS** |
| | Border bottom | `none` | `none` | `0` | **PASS** |
| **Host Highlights (`._ZOaIER`)** | Border top | `1px solid var(--line-soft)` | `1px solid var(--line-soft)` | `0` | **PASS** |
| | Padding | `32px 0` | `32px 0` | `0` | **PASS** |
| | Height | `233.60px` | `233.60px` | `0.00px` | **PASS (0.0px diff)** |
| | Icon Width x Height | `24px x 24px` | `24px x 24px` | `0` | **PASS** |
| | Border bottom | `1px solid var(--line-soft)` | `1px solid var(--line-soft)` | `0` | **PASS** |
