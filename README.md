# Prism — Art Supplies & Stationery E-Commerce Prototype

## Website Purpose
Prism is a front-end e-commerce website created by John Rafael Que, enrolled in Far Eastern University for the subject CCS0027.
Designed for students, artists, and stationery enthusiasts, the site showcases curated art and writing supplies—including micro-pens, brush markers, watercolor pads, notebooks, washi tapes, and stickers—through a cohesive, user-friendly online storefront.

## Live Links
Public Repository: https://github.com/DefinitelyGabber/SamplePrism
Live GitHub Pages Website: https://definitelygabber.github.io/SamplePrism/


## Features
* **Multi-Page Navigation & Consistent Visual Identity:** Three interconnected pages (`index.html`, `product-catalog.html`, and `contact-us.html`) unified by a warm cream (`#FAF7F2`), charcoal (`#1B1B1B`), butter yellow (`#FFEEB3`), and tangerine orange (`#FB6C00`) color palette, paired with **Great Vibes**, **Federant**, and **Lora** typography.
* **Homepage (`index.html`):** Full-bleed hero banner, brand story overview, promotional highlight bar, and a 3-card Featured Products showcase linking directly to the catalog.
* **Interactive Product Catalog (`product-catalog.html`):**
  * **Real-Time Search Bar:** Filters products dynamically as the user types by matching product names and descriptions.
  * **Category Filter Dropdown:** Filters items by *Pens & Markers*, *Paper & Pads*, and *Crafts & Accessories*.
  * **Interactive Add-to-Cart Simulation:** Tracks running cart item count and calculates the total price in PHP (`₱`), displaying instant confirmation popups via **SweetAlert2**.
* **Contact Us Page (`contact-us.html`):**
  * Studio address, support email, phone/Viber details, operating hours, and social media links.
  * **Client-Side Form Validation:** Validates required fields (Full Name, Email Address, Topic, Message) and email format using regular expressions, displaying SweetAlert2 warning feedback for invalid input and a simulated confirmation modal upon valid submission.
* **Responsive & Accessible Design:** Built with Bootstrap 5 grid utilities, CSS Flexbox, and custom media queries tested across mobile (`320px`), tablet (`768px`), and desktop (`1440px`) viewports, complete with semantic HTML5 structure, paired `<label>` attributes, descriptive `alt` text, and `:focus-visible` keyboard navigation outlines.
