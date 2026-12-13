This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Google Analytics

Google Analytics 4 and Google Ads purchase tracking are loaded only in
production and only when valid IDs are configured. Add these variables locally
and in your hosting provider:

```bash
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
NEXT_PUBLIC_GOOGLE_ADS_ID=AW-XXXXXXXXXX
NEXT_PUBLIC_GOOGLE_ADS_PURCHASE_LABEL=XXXXXXXXXXXX
```

These IDs are public by design — they are sent to the browser to load the tag.
Do not put secret keys or API tokens in `NEXT_PUBLIC_*` variables. The
analytics integration also disables Google signals and ad personalization.

## Pinterest product feed

The static Pinterest catalog feed is served at:

<https://www.customizephonecase.com/pinterest-feed.xml>

Its source is [`public/pinterest-feed.xml`](public/pinterest-feed.xml). It
contains one listing for the Custom iPhone Case at the `$29.99` base price,
with availability permanently set to `in stock` because every case is made to
order. Update `g:price` or `g:availability` in that file if those details
change.

The feed's main image is the 1000×1500 image at
`public/pinterest/custom-iphone-case-horse.jpg`, cropped from
`public/products/custom-iphone-case-3.jpg` to meet Pinterest's 2:3 image
recommendation.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
