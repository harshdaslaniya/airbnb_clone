# Step 11 — Listing Description Section: Reference Analysis

## 1. DOM Structure

`
div._YidPyi [style="border-top: 1px solid var(--line-soft)"]
  ├── div._yWMtoE                     ← Translation notice
  │     └── span
  │           ├── "Some info has been automatically translated. "
  │           └── a[href="#"] → "Show original"
  ├── p#descText._kfKUOt              ← Description text (truncated state)
  │     └── [text content]
  └── button#descMore._yWwrkC         ← Show more/less button
        ├── "Show more "
        └── span._VUbbfz
              └── svg [chevron right icon]
`

## 2. Exact Text Content

`
🌴 Plan Your Relaxing Holiday at Amor De Goa by Mirashya Homes! ✨ Stay in this cozy 1BHK in the heart of Candolim, featuring a private jacuzzi 🛁 for the perfect unwind. Enjoy high-speed WiFi 💻, Smart TV 📺, pet-friendly comfort 🐾, and stylish interiors. Just minutes from Candolim Beach 🏖️, popular cafés, restaurants, and nightlife 🍹, it's ideal for couples seeking romance, relaxation, and a touch of luxury in North Goa. ❤️🌴
`

## 3. CSS Rules

### Container: ._YidPyi
padding: 26px 0 32px
border-top: 1px solid var(--line-soft) [inline style]

### ._YidPyi p
font-size: 16px
line-height: 1.5
white-space: pre-line

### ._YidPyi ._kfKUOt (truncated)
max-height: 6.2em
overflow: hidden
mask-image: linear-gradient(#000 62%, transparent)

### ._yWMtoE
display: flex; align-items: center; gap: 10px
background: var(--grey100) = #f7f7f7
border-radius: 12px; padding: 16px 18px
font-size: 14px; color: #222; margin-bottom: 8px

### ._yWwrkC (Show More button)
background: none; border: none; padding: 0
margin-top: 14px; font-size: 16px; font-weight: 500
color: #222; text-decoration: underline
text-underline-offset: 3px
display: inline-flex; align-items: center; gap: 6px

### ._VUbbfz (icon container)
width: 14px; height: 14px

## 4. Show More Behavior

- Initially p._kfKUOt → truncated (max-height: 6.2em, mask-fade)
- Click → remove _kfKUOt from p → full text, button says "Show less"
- NO animation, NO modal — pure inline toggle

## 5. Geometry at 1440px

HostHighlights: top=980.86, height=238.84
Description: top=1219.70, height=252.82
Translation note: top=1246.50, height=52.01
Description p: top=1306.51, height=99.20
Show More btn: top=1419.71, height=20.80
