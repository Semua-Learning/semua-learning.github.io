/*
 * Store configuration: shop details, products and payment links.
 * Payments happen on each provider's hosted checkout page; this site never handles card details.
 * A Buy button appears only for providers with enabled: true and a checkout link for that product.
 */
window.STORE = {
  shopName: "Semua",            
  supportEmail: "semualearning@gmail.com",    
  providers: {
    polar:  { label: "Buy now",                 note: "Card payment in USD · secure checkout by Polar", enabled: true },
    paypal: { label: "Pay with PayPal",          note: "USD",                                              enabled: false },
    local:  { label: "Pay in JMD (Jamaica)",     note: "Local payment option",                             enabled: false }
  },
  // Kemi's book comes with every Little Gardeners purchase. Turn on only once the Polar product holds the Kemi files.
  included: {
    enabled: true,
    productId: "little-gardeners",
    title: "Includes the Kemi's Pumpkin Seed picture book",
    text: "The book (ages 2–5) is sold separately for US$4.00, and it comes with Little Gardeners at no extra cost. You also get Kemi's picture cards and a one-page guide to the week.",
    badge: "Includes Kemi's Pumpkin Seed picture book",
    pointerId: "kemis-pumpkin-seed",
    pointerText: "This book is included when you buy Little Gardeners (US$6.00)."
  },
  products: [
    {
      id: "little-gardeners",
      title: "Little Gardeners — Farm & Garden Preschool Unit",
      short: "A complete one-week unit for ages 3–5: 5 lesson plans and 15 printables, including a certificate and a family letter.",
      price: "US$6.00",
      image: "assets/img/listing-01-cover.png",
      page: "products/little-gardeners.html",
      freeSample: "assets/files/little-gardeners-FREE-SAMPLE.pdf",
      checkout: {
        polar:  "https://buy.polar.sh/polar_cl_OF5XhY5WIk0FhEh94jFJCbJHz9wgxflBBmirW424noN",
        paypal: "",
        local:  ""
      }
    },
    {
      id: "kemis-pumpkin-seed",
      title: "Kemi's Pumpkin Seed — Printable Picture Book",
      short: "Kemi plants a pumpkin seed with Granny and watches it grow. Two editions (ages 2–3 and 4–5), printable and ebook, plus bonus sequencing cards.",
      price: "US$4.00",
      image: "assets/img/kemi-book-cover.png",
      page: "products/kemis-pumpkin-seed.html",
      freeSample: "assets/files/kemis-pumpkin-seed-FREE-SAMPLE.pdf",
      checkout: {
        polar:  "https://buy.polar.sh/polar_cl_eVk68ivV9c4XUvZHzrftiCeP14nmXLWy9uEOp2Unphr",
        paypal: "",
        local:  ""
      }
    },
    {
      id: "amara-kindness-circle",
      title: "Amara and the Kindness Circle — Story & Activity Book",
      short: "A kindness story for ages 3–5 set in a Jamaican school yard: a 10-page illustrated story, 9 activities and 8 printables about including others.",
      price: "US$5.00",
      image: "assets/img/amara-book-cover.png",
      page: "products/amara-and-the-kindness-circle.html",
      freeSample: "assets/files/amara-kindness-circle-FREE-SAMPLE.pdf",
      checkout: { polar: "https://buy.polar.sh/polar_cl_7vjMKqst0yy8tY8Aj7hrL2nBKi7Xem36qMRKV0FQ77E", paypal: "", local: "" }
    },
    {
      id: "i-am-an-african-set",
      title: "I Am an African — Sunda's Reading Book + Workbook Set",
      short: "Meet Sunda, born in Jamaica, whose ancestors came from Africa. A read-aloud book and an activity workbook for ages 2–4 about heritage and pride.",
      price: "US$5.00",
      image: "assets/img/sunda-set-cover.png",
      page: "products/i-am-an-african-sunda.html",
      freeSample: "assets/files/i-am-an-african-sunda-FREE-SAMPLE.pdf",
      checkout: { polar: "https://buy.polar.sh/polar_cl_4KQykzTZbqOW8Ytl8HMl4SacBSbahnzOan5wh0HMRDa", paypal: "", local: "" }
    },
    {
      id: "i-am-an-african-reading-book", listed: false,
      title: "Sunda's Story (Reading Book only)", short: "", price: "US$3.00",
      image: "assets/img/sunda-set-cover.png", page: "products/i-am-an-african-sunda.html", freeSample: "assets/files/i-am-an-african-sunda-FREE-SAMPLE.pdf",
      checkout: { polar: "https://buy.polar.sh/polar_cl_MfXpMabkomGAOoPozPfiRfybdZN1PcZc0HCzz3AzVuH", paypal: "", local: "" }
    },
    {
      id: "i-am-an-african-workbook", listed: false,
      title: "My Workbook with Sunda (Workbook only)", short: "", price: "US$3.00",
      image: "assets/img/sunda-set-cover.png", page: "products/i-am-an-african-sunda.html", freeSample: "assets/files/i-am-an-african-sunda-FREE-SAMPLE.pdf",
      checkout: { polar: "https://buy.polar.sh/polar_cl_orxMQkmpdzN7Iyc02BzfQgGIYfmREOQEfuEBb3d8WTs", paypal: "", local: "" }
    }
  ]
};
