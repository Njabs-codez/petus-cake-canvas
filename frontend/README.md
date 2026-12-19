# Petus Cake Canvas

Project Overview:

Build a modern, warm, and inviting e-commerce website for my custom cake and cupcake business, [Cakes by Petu]. The design should use soft pastel tones (cream, blush pink, and warm gold accents), clean typography, and a mobile-friendly layout that puts high-resolution photography front and center.

1. Front Page (Hero & Portfolio Gallery):

Hero Section: A welcoming banner at the very top with a headline like "Handcrafted Custom Cakes & Cupcakes Made for Your Sweetest Moments" and two primary call-to-action buttons: "Customize Your Order" and "View My Creations".

Portfolio Gallery ("Cakes I've Done"): Directly below the hero section on the front page, create an interactive masonry or grid photo gallery showcasing past cakes and cupcakes I have made. Include category filter tabs (e.g., All, Birthdays, Weddings, Cupcakes, Custom Themes) and allow visitors to click any photo to open a clean modal showing details about the cake (flavor, size, and an "Order Something Similar" button that takes them to the customizer). Include placeholder images and an easy way for me to swap in my own photos later.

2. Interactive Cake & Cupcake Customizer Section:

Create a step-by-step interactive customizer where customers can build their order and see the price update dynamically in real time:

Step 1 – Base Type: Choose between a Custom Cake (with size options: 6-inch, 8-inch, 10-inch, or 2-Tier) or Cupcakes (with quantity options: Box of 6, 12, or 24).

Step 2 – Flavors & Frosting: Dropdowns or visual cards for sponge flavor (e.g., Vanilla Bean, Rich Chocolate, Red Velvet, Lemon) and buttercream/frosting flavor.

Step 3 – Regular Cake & Cupcake Accessories (Add-ons): Create a visual checklist with checkboxes and small price add-ons for standard decorations and accessories that work for both cakes and cupcakes:

Custom Cake Topper / Mini Cupcake Toppers (with a text box for custom wording)

Number or Sparkler Candles

Edible Gold/Silver Leaf Flakes

Fresh Florals or Berries

Custom Color Sprinkles / Pearls

Chocolate Drip (Dark, White, or Colored)

Custom Piping / Writing Message (with a text box for the message)

Step 4 – Summary & Cart: Display a live order summary with itemized pricing, a special dietary/allergy notes box, and an "Add to Cart" button.

3. Cart, Checkout & Post-Payment Date Selection:

Shopping Cart & Checkout: Build a slide-out cart drawer and a clean checkout page where customers enter their name, email, and phone number, and complete payment (set up a Stripe checkout flow or simulated payment confirmation screen).

Post-Payment Date Picker (Crucial Step): Immediately after payment is confirmed on the Order Confirmation screen, present a prominent, mandatory "Select Your Ready-By Date" interactive calendar widget.

Disable same-day/next-day dates (enforce a minimum 3-day lead time for baking).

Allow the customer to select their preferred pickup or delivery date and a time window (e.g., Morning 9 AM–12 PM, Afternoon 12 PM–4 PM).

Once they click "Confirm Date", display a final receipt showing their customized order, payment confirmation, and locked-in completion date.

This is the business Instagram for references on the website: https://www.instagram.com/cakes_by_petu?bqrl=MWU0YXphOHR5eTY1dg==

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/843c1913-d688-451a-8830-02c40500b43a).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
