// Free beauty tools: data-driven quizzes. Each option adds points to one or more result keys;
// the highest score wins. Results are general guidance, not medical or dermatological advice.

export const toolPath = (slug) => `/beauty-tools/${slug}`;

export const TOOLS = [
  // ------------------------------------------------------------------ SKIN
  {
    slug: 'skin-type-quiz',
    icon: '🧴',
    area: 'Skin',
    name: 'Skin Type Quiz',
    short: 'Dry, oily, combination, normal or sensitive? Find out in 5 questions.',
    heroImage: 'bride-red-closeup.jpg',
    metaTitle: 'Free Skin Type Quiz – Find Your Skin Type & Makeup Tips | BlushWithAjita',
    metaDescription: 'Take our free 5-question skin type quiz to find out if your skin is dry, oily, combination, normal or sensitive, with makeup prep and foundation tips from a bridal makeup artist.',
    intro: 'Knowing your skin type is the first step to makeup that looks fresh all day. Answer five quick questions about how your skin behaves and get personalised prep and base tips.',
    questions: [
      { q: 'One hour after washing your face (no products), your skin feels…', options: [
        { label: 'Tight, maybe a little flaky', scores: { dry: 2 } },
        { label: 'Shiny all over', scores: { oily: 2 } },
        { label: 'Shiny on forehead and nose, normal on cheeks', scores: { combination: 2 } },
        { label: 'Comfortable, no change', scores: { normal: 2 } },
        { label: 'Red, itchy or stinging', scores: { sensitive: 2 } },
      ] },
      { q: 'By midday, your face usually looks…', options: [
        { label: 'Dull or dry, makeup looks patchy', scores: { dry: 2 } },
        { label: 'Greasy all over', scores: { oily: 2 } },
        { label: 'Oily T-zone, rest is fine', scores: { combination: 2 } },
        { label: 'Pretty much the same as the morning', scores: { normal: 2 } },
      ] },
      { q: 'How do your pores look?', options: [
        { label: 'Barely visible', scores: { dry: 1, normal: 1 } },
        { label: 'Large and visible all over', scores: { oily: 2 } },
        { label: 'Larger on the nose and forehead', scores: { combination: 2 } },
        { label: 'Small to medium, evenly', scores: { normal: 1 } },
      ] },
      { q: 'How often do you get breakouts?', options: [
        { label: 'Rarely', scores: { dry: 1, normal: 1 } },
        { label: 'Often, anywhere on the face', scores: { oily: 2 } },
        { label: 'Sometimes, mostly on the T-zone', scores: { combination: 2 } },
        { label: 'When I try new products', scores: { sensitive: 2 } },
      ] },
      { q: 'When you try a new product or spend time in the sun, your skin…', options: [
        { label: 'Gets red, itchy or irritated easily', scores: { sensitive: 3 } },
        { label: 'Feels even drier', scores: { dry: 1 } },
        { label: 'Gets oilier', scores: { oily: 1, combination: 1 } },
        { label: 'Rarely reacts', scores: { normal: 1 } },
      ] },
    ],
    results: {
      dry: {
        title: 'Dry Skin',
        summary: 'Your skin makes less natural oil, so it can feel tight and look dull, and makeup may cling to dry patches.',
        sections: [
          ['Makeup prep', ['Hydrating serum + rich moisturiser 10 minutes before makeup', 'A dewy or hydrating primer', 'Lip balm first, lipstick later']],
          ['Your best base', ['Satin or dewy foundation, applied in thin layers', 'Cream blush and cream highlighter', 'Powder only where needed']],
          ['Avoid', ['Heavy matte foundations and too much baking', 'Harsh scrubs right before an event']],
        ],
      },
      oily: {
        title: 'Oily Skin',
        summary: 'Your skin makes extra oil, so it shines through the day. The good news: oily skin often ages beautifully.',
        sections: [
          ['Makeup prep', ['Gentle gel cleanser and a light gel moisturiser', 'Mattifying or pore-blurring primer', 'Blotting papers in your bag']],
          ['Your best base', ['Long-wear or matte foundation', 'Set with a fine translucent powder', 'Airbrush makeup is great for long, hot days']],
          ['Avoid', ['Skipping moisturiser (it can make skin oilier)', 'Adding more powder all day; blot instead']],
        ],
      },
      combination: {
        title: 'Combination Skin',
        summary: 'Oily in the T-zone (forehead, nose, chin) and normal or dry on the cheeks, the most common skin type.',
        sections: [
          ['Makeup prep', ['Light moisturiser all over', 'Mattifying primer on the T-zone only', 'Hydrating primer on the cheeks']],
          ['Your best base', ['Natural or satin long-wear foundation', 'Powder the T-zone, keep cheeks glowy', 'Setting spray to melt layers together']],
          ['Avoid', ['One product for the whole face; treat zones differently']],
        ],
      },
      normal: {
        title: 'Normal / Balanced Skin',
        summary: 'Lucky you! Your skin is balanced: not too oily, not too dry, and rarely reactive.',
        sections: [
          ['Makeup prep', ['Simple moisturiser and SPF in the day', 'Any primer suited to the look you want']],
          ['Your best base', ['Any finish works, from dewy to matte', 'Natural-finish HD foundation looks beautiful on camera']],
          ['Keep it that way', ['Consistent, simple skincare', 'Don’t over-exfoliate before events']],
        ],
      },
      sensitive: {
        title: 'Sensitive Skin',
        summary: 'Your skin reacts easily to new products, fragrance or weather. Calm, gentle prep is key.',
        sections: [
          ['Makeup prep', ['Fragrance-free, soothing moisturiser', 'Patch-test any new product 48 hours before an event', 'Tell your makeup artist about any allergies']],
          ['Your best base', ['Lightweight, non-comedogenic products', 'Mineral or sensitive-skin formulas', 'Fewer layers, gently applied']],
          ['Avoid', ['Trying new skincare in the week before your wedding', 'Heavy fragrance near the face']],
        ],
      },
    },
  },

  // ------------------------------------------------------------------ UNDERTONE (with photo)
  {
    slug: 'undertone-finder',
    icon: '🎨',
    area: 'Skin tone',
    name: 'Undertone & Skin Tone Finder',
    short: 'Warm, cool or neutral? Answer 4 questions or scan a selfie to find your best shades.',
    heroImage: 'bride-maroon-2.jpg',
    photo: true,
    metaTitle: 'Free Undertone Finder – Warm, Cool or Neutral? Selfie Scan | BlushWithAjita',
    metaDescription: 'Find your skin undertone (warm, cool or neutral) with 4 quick questions and an optional private selfie scan. Get the best lipstick, blush, outfit and jewellery shades for you.',
    intro: 'Your undertone is the subtle colour under your skin. It decides which lipsticks, blushes, lehenga colours and jewellery make you glow. Answer four quick questions, and for extra accuracy add a selfie scan.',
    questions: [
      { q: 'Look at the veins on the inside of your wrist in daylight. They look…', options: [
        { label: 'Greenish', scores: { warm: 2 } },
        { label: 'Blue or purple', scores: { cool: 2 } },
        { label: 'A mix / hard to tell', scores: { neutral: 2 } },
      ] },
      { q: 'Which jewellery makes your skin look brighter?', options: [
        { label: 'Gold', scores: { warm: 2 } },
        { label: 'Silver or platinum', scores: { cool: 2 } },
        { label: 'Both look good', scores: { neutral: 2 } },
      ] },
      { q: 'In the sun, your skin usually…', options: [
        { label: 'Tans easily, rarely burns', scores: { warm: 2 } },
        { label: 'Burns or turns pink easily', scores: { cool: 2 } },
        { label: 'Burns a little, then tans', scores: { neutral: 2 } },
      ] },
      { q: 'Which looks better next to your face?', options: [
        { label: 'Cream / off-white', scores: { warm: 2 } },
        { label: 'Pure bright white', scores: { cool: 2 } },
        { label: 'Both look fine', scores: { neutral: 2 } },
      ] },
    ],
    results: {
      warm: {
        title: 'Warm Undertone',
        summary: 'Your skin has golden, peachy or yellow undertones. Earthy, rich and golden shades make you glow.',
        swatches: [['Coral', '#e0705a'], ['Peach nude', '#d99577'], ['Brick red', '#a33a2c'], ['Terracotta', '#b85d3c'], ['Bronze', '#a0703a']],
        sections: [
          ['Lips & cheeks', ['Coral, peach, terracotta and orange-reds', 'Peach or apricot blush']],
          ['Eyes', ['Bronze, copper, gold and warm browns']],
          ['Outfits & jewellery', ['Red-orange, rust, mustard, olive and ivory lehengas', 'Yellow gold and kundan jewellery']],
        ],
      },
      cool: {
        title: 'Cool Undertone',
        summary: 'Your skin has pink, red or bluish undertones. Jewel tones and rosy shades look stunning on you.',
        swatches: [['Rose pink', '#c75b7a'], ['Blue-red', '#b0213b'], ['Berry', '#8e2a4f'], ['Mauve', '#a86f86'], ['Plum', '#6e2c4f']],
        sections: [
          ['Lips & cheeks', ['Rose, berry, mauve and blue-based reds', 'Pink or rose blush']],
          ['Eyes', ['Silver, taupe, plum and cool browns']],
          ['Outfits & jewellery', ['Wine, maroon, emerald, royal blue and pastel pink lehengas', 'Polki, silver, platinum and rose gold']],
        ],
      },
      neutral: {
        title: 'Neutral Undertone',
        summary: 'Your skin has a balance of warm and cool undertones, so you can wear almost any shade.',
        swatches: [['Rosy nude', '#c48478'], ['True red', '#b5282e'], ['Dusty rose', '#b97a80'], ['Soft coral', '#d77d68'], ['Mauve brown', '#8f5a55']],
        sections: [
          ['Lips & cheeks', ['Rosy nudes, dusty pinks and true reds', 'Soft rose or soft peach blush']],
          ['Eyes', ['Champagne, soft bronze and taupe']],
          ['Outfits & jewellery', ['Almost any colour, especially classic red, blush pink and maroon', 'Both gold and silver suit you']],
        ],
      },
    },
  },

  // ------------------------------------------------------------------ FACE
  {
    slug: 'face-shape-finder',
    icon: '💎',
    area: 'Face',
    name: 'Face Shape Finder',
    short: 'Find your face shape, plus the contouring, brows, hairstyles and earrings that flatter it.',
    heroImage: 'bride-pink-1.jpg',
    metaTitle: 'Free Face Shape Finder – Contour, Hairstyle & Jewellery Tips | BlushWithAjita',
    metaDescription: 'Find your face shape (oval, round, square, heart, long or diamond) with 4 easy questions, and get contouring, brow, bridal hairstyle and earring tips that flatter you.',
    intro: 'Pull your hair back, stand in front of a mirror and answer four questions. You’ll get your face shape plus makeup and styling tips made for it.',
    questions: [
      { q: 'Compare the length of your face to its width. Your face is…', options: [
        { label: 'Clearly longer than it is wide', scores: { oval: 1, long: 2, heart: 1, diamond: 1 } },
        { label: 'About as long as it is wide', scores: { round: 2, square: 2 } },
        { label: 'A little longer than wide', scores: { oval: 2, heart: 1 } },
      ] },
      { q: 'Where is your face widest?', options: [
        { label: 'Forehead', scores: { heart: 3 } },
        { label: 'Cheekbones', scores: { diamond: 2, oval: 1, round: 1 } },
        { label: 'Jaw', scores: { square: 3 } },
        { label: 'About the same everywhere', scores: { long: 2, square: 1, round: 1 } },
      ] },
      { q: 'Your jawline is…', options: [
        { label: 'Soft and rounded', scores: { round: 2, oval: 1 } },
        { label: 'Sharp and angular', scores: { square: 2, long: 1 } },
        { label: 'Narrow, with a pointed chin', scores: { heart: 2, diamond: 1 } },
        { label: 'Gently tapered', scores: { oval: 2 } },
      ] },
      { q: 'Your forehead is…', options: [
        { label: 'Wide', scores: { heart: 1, square: 1 } },
        { label: 'Narrow compared to cheekbones', scores: { diamond: 2 } },
        { label: 'Medium', scores: { oval: 1, round: 1, long: 1 } },
      ] },
    ],
    results: {
      oval: {
        title: 'Oval Face',
        summary: 'Balanced proportions with a gently rounded jaw: the most versatile face shape.',
        sections: [
          ['Contour & brows', ['Light contour under the cheekbones only', 'Soft, natural arched brows']],
          ['Bridal hairstyles', ['Almost anything works: low bun, side braid or open waves']],
          ['Earrings & tikka', ['Any shape: jhumkas, chandbalis, studs', 'Medium-size maang tikka']],
        ],
      },
      round: {
        title: 'Round Face',
        summary: 'Soft curves with similar length and width, and full, youthful cheeks.',
        sections: [
          ['Contour & brows', ['Contour from ear towards the mouth to add definition', 'Higher-arched brows add length']],
          ['Bridal hairstyles', ['Volume at the crown, centre or side partings', 'Avoid very flat, tight styles']],
          ['Earrings & tikka', ['Long drops and elongated chandbalis', 'A longer maang tikka']],
        ],
      },
      square: {
        title: 'Square Face',
        summary: 'A strong, angular jawline with forehead, cheeks and jaw of similar width.',
        sections: [
          ['Contour & brows', ['Soften the jaw corners with contour', 'Curved, rounded brows']],
          ['Bridal hairstyles', ['Soft waves and loose curls around the face', 'Side-swept or face-framing strands']],
          ['Earrings & tikka', ['Round jhumkas and hoops', 'Rounded, delicate maang tikka']],
        ],
      },
      heart: {
        title: 'Heart Face',
        summary: 'A wider forehead and cheekbones tapering to a narrow, pointed chin.',
        sections: [
          ['Contour & brows', ['Contour the temples lightly, highlight the chin', 'Soft, rounded brows']],
          ['Bridal hairstyles', ['Side partings and volume at the jaw level', 'Low buns and side braids']],
          ['Earrings & tikka', ['Earrings wider at the bottom, like chandbalis', 'A small, delicate tikka']],
        ],
      },
      long: {
        title: 'Long / Oblong Face',
        summary: 'Your face is longer than it is wide, with straight sides.',
        sections: [
          ['Contour & brows', ['Contour the top of the forehead and under the chin', 'Straighter, horizontal brows']],
          ['Bridal hairstyles', ['Volume at the sides, soft waves', 'Side-swept fringe or face-framing layers']],
          ['Earrings & tikka', ['Wide studs, round jhumkas and chandbalis', 'A broader, shorter maang tikka or a matha patti']],
        ],
      },
      diamond: {
        title: 'Diamond Face',
        summary: 'Wide, high cheekbones with a narrower forehead and chin: naturally striking.',
        sections: [
          ['Contour & brows', ['Highlight the forehead and chin, soft contour under the cheekbones', 'Curved brows to soften']],
          ['Bridal hairstyles', ['Fuller styles at the forehead and chin, side-swept fringe', 'Half-up styles']],
          ['Earrings & tikka', ['Teardrop earrings and chandbalis', 'A statement maang tikka or matha patti']],
        ],
      },
    },
  },

  // ------------------------------------------------------------------ LIPS
  {
    slug: 'lip-shade-finder',
    icon: '💋',
    area: 'Lips',
    name: 'Lip Shade Finder',
    short: 'Find the lipstick family that suits your undertone, skin and occasion.',
    heroImage: 'bride-maroon-1.jpg',
    metaTitle: 'Free Lip Shade Finder – Best Lipstick Colour for You | BlushWithAjita',
    metaDescription: 'Find the best lipstick shades for your skin tone, undertone and occasion, from bridal reds to everyday nudes, with application tips from a makeup artist.',
    intro: 'The right lipstick can change your whole look. Tell us about your skin and your occasion, and we’ll suggest the lip shades that suit you best.',
    questions: [
      { q: 'Your undertone is…', hint: 'Not sure? Try our Undertone Finder.', options: [
        { label: 'Warm (gold suits me)', scores: { coral: 2, peach: 2, red: 1 } },
        { label: 'Cool (silver suits me)', scores: { rose: 2, berry: 2, red: 1 } },
        { label: 'Neutral / both', scores: { rose: 1, red: 1, mauve: 1, peach: 1 } },
        { label: 'Not sure', scores: { red: 1, rose: 1 } },
      ] },
      { q: 'Your skin tone is…', options: [
        { label: 'Fair', scores: { rose: 1, peach: 1, coral: 1 } },
        { label: 'Wheatish / medium', scores: { coral: 1, red: 1, mauve: 1 } },
        { label: 'Dusky / deep', scores: { berry: 2, mauve: 1, red: 1 } },
      ] },
      { q: 'What’s the occasion?', options: [
        { label: 'My wedding / pheras', scores: { red: 3, berry: 1 } },
        { label: 'Day function (haldi, mehendi)', scores: { coral: 2, peach: 1 } },
        { label: 'Party or reception', scores: { berry: 2, red: 1, mauve: 1 } },
        { label: 'Everyday / office', scores: { peach: 2, rose: 1, mauve: 1 } },
      ] },
      { q: 'How bold do you like your lips?', options: [
        { label: 'Natural, “my lips but better”', scores: { peach: 2, rose: 2, mauve: 1 } },
        { label: 'Noticeable but soft', scores: { coral: 1, rose: 1, mauve: 1 } },
        { label: 'Bold statement', scores: { red: 2, berry: 2 } },
      ] },
    ],
    results: {
      red: { title: 'Classic Bridal Reds', summary: 'A timeless red is your power shade, perfect for pheras and the wedding day.', swatches: [['Orange-red', '#c23b22'], ['True red', '#b5282e'], ['Blue-red', '#9e1b32'], ['Brick red', '#a33a2c']],
        sections: [['How to wear it', ['Line and fill the lips with a matching liner first', 'Blot and reapply for long wear', 'Warm skin: orange-reds; cool skin: blue-reds']]] },
      berry: { title: 'Berry & Wine', summary: 'Deep, rich berry and wine shades look luxurious, especially for evening events.', swatches: [['Berry', '#8e2a4f'], ['Wine', '#6d1f2f'], ['Plum', '#6e2c4f'], ['Raspberry', '#a8325a']],
        sections: [['How to wear it', ['Keep eyes softer to balance a deep lip', 'Use a lip brush for clean edges', 'Perfect for receptions and sangeet']]] },
      rose: { title: 'Rose & Soft Pinks', summary: 'Rosy pinks give you a fresh, romantic glow that looks lovely in daylight photos.', swatches: [['Rose pink', '#c75b7a'], ['Dusty rose', '#b97a80'], ['Blush pink', '#d98b97'], ['Rosewood', '#9e5a63']],
        sections: [['How to wear it', ['Pair with soft pink blush for a monochrome look', 'A touch of gloss in the centre adds fullness']]] },
      coral: { title: 'Coral & Terracotta', summary: 'Warm corals and terracottas bring sunshine to your face, ideal for day functions.', swatches: [['Coral', '#e0705a'], ['Terracotta', '#b85d3c'], ['Soft coral', '#d77d68'], ['Burnt orange', '#c2562c']],
        sections: [['How to wear it', ['Great with bronze or gold eyes', 'Lovely with yellow, mustard and green outfits']]] },
      peach: { title: 'Peach & Warm Nudes', summary: 'Soft peachy nudes look effortless and polished, perfect for everyday and natural looks.', swatches: [['Peach nude', '#d99577'], ['Caramel', '#b8785a'], ['Apricot', '#e3a07f'], ['Toffee', '#a86a4f']],
        sections: [['How to wear it', ['Choose a nude one shade deeper than your lips, not paler', 'Line with a slightly deeper liner for definition']]] },
      mauve: { title: 'Mauve & Brown Nudes', summary: 'Mauves and mauve-browns are elegant, modern and suit medium to deep skin beautifully.', swatches: [['Mauve', '#a86f86'], ['Mauve brown', '#8f5a55'], ['Cocoa', '#7a4b3f'], ['Rosy brown', '#a06a64']],
        sections: [['How to wear it', ['Perfect with smoky or brown eyes', 'A satin finish keeps it from looking flat']]] },
    },
  },

  // ------------------------------------------------------------------ HAIR
  {
    slug: 'bridal-hairstyle-finder',
    icon: '💇‍♀️',
    area: 'Hair',
    name: 'Bridal Hairstyle Finder',
    short: 'Bun, braid, waves or half-up? Find the bridal hairstyle that suits your hair and dupatta.',
    heroImage: 'bride-rust-2.jpg',
    metaTitle: 'Free Bridal Hairstyle Finder – Bun, Braid or Open Hair? | BlushWithAjita',
    metaDescription: 'Find your perfect bridal hairstyle based on your hair length, texture, dupatta and wedding vibe, plus a simple pre-wedding hair care plan.',
    intro: 'Your hairstyle has to work with your hair, your dupatta and the mood of your wedding. Answer five quick questions to find the bridal hairstyle that suits you.',
    questions: [
      { q: 'Your hair length is…', options: [
        { label: 'Short (above shoulders)', scores: { halfup: 1, waves: 2 } },
        { label: 'Shoulder length', scores: { waves: 1, halfup: 2, bun: 1 } },
        { label: 'Long', scores: { bun: 1, braid: 2, waves: 1 } },
        { label: 'Very long', scores: { braid: 3, bun: 1 } },
      ] },
      { q: 'Your hair texture is…', options: [
        { label: 'Straight and silky', scores: { bun: 2, halfup: 1 } },
        { label: 'Wavy', scores: { waves: 2, halfup: 1 } },
        { label: 'Curly', scores: { waves: 2, braid: 1 } },
        { label: 'Frizzy or hard to manage', scores: { bun: 2, braid: 2 } },
      ] },
      { q: 'Your dupatta will be…', options: [
        { label: 'Heavy and covering my head', scores: { bun: 3 } },
        { label: 'Light, draped on the head', scores: { bun: 1, braid: 1, halfup: 1 } },
        { label: 'On the shoulders, not the head', scores: { waves: 2, halfup: 2, braid: 1 } },
      ] },
      { q: 'Your wedding vibe is…', options: [
        { label: 'Traditional and royal', scores: { bun: 2, braid: 1 } },
        { label: 'Modern and elegant', scores: { halfup: 2, bun: 1 } },
        { label: 'Boho / destination / outdoors', scores: { waves: 2, braid: 2 } },
      ] },
      { q: 'Will you add flowers or gajra?', options: [
        { label: 'Yes, lots of fresh flowers', scores: { bun: 2, braid: 2 } },
        { label: 'A few small flowers', scores: { halfup: 1, waves: 1 } },
        { label: 'No flowers', scores: { waves: 1, halfup: 1 } },
      ] },
    ],
    results: {
      bun: { title: 'Classic Low Bun', summary: 'A sleek or textured low bun is elegant, holds a heavy dupatta perfectly and lasts all day.',
        sections: [['Style it with', ['Gajra or fresh flowers around the bun', 'A centre or side parting', 'Soft face-framing strands for a modern touch']], ['Good to know', ['Best choice for heavy dupattas and long ceremonies', 'Works on almost every hair type']]] },
      braid: { title: 'Bridal Braid (Choti / Fishtail)', summary: 'A long braid shows off your hair and looks stunning with flowers and hair accessories.',
        sections: [['Style it with', ['Paranda or flower strings woven in', 'A puffed crown for volume', 'Fishtail or messy braid for destination weddings']], ['Good to know', ['Extensions can add length if needed', 'Great for mehendi, haldi and outdoor ceremonies']]] },
      waves: { title: 'Soft Open Waves', summary: 'Loose, glossy waves feel romantic and modern, especially for receptions and destination weddings.',
        sections: [['Style it with', ['A small side accessory or a few flowers', 'Volume at the roots', 'Strong-hold spray to keep curls in humidity']], ['Good to know', ['Best when the dupatta sits on the shoulders', 'Lovely for receptions, engagements and pre-wedding shoots']]] },
      halfup: { title: 'Half-Up, Half-Down', summary: 'The best of both: hair off your face, length on display, and room for a dupatta.',
        sections: [['Style it with', ['Twisted or braided crown with soft curls below', 'A statement hair accessory at the back', 'Light volume at the crown']], ['Good to know', ['Great for short-to-shoulder-length hair', 'Feels modern but still bridal']]] },
    },
  },

  // ------------------------------------------------------------------ BRIDAL LOOK (also on home page)
  {
    slug: 'bridal-look-finder',
    icon: '👰',
    area: 'Bridal',
    name: 'Bridal Look Finder',
    short: 'Classic royal, soft glam, dewy minimal or bold glam? Find your bridal makeup style.',
    heroImage: 'bride-red-velvet-2.jpg',
    metaTitle: 'Bridal Look Finder Quiz – Which Bridal Makeup Style Suits You? | BlushWithAjita',
    metaDescription: 'Take the free bridal look finder quiz to discover your bridal makeup style (classic royal, soft glam, dewy minimal or bold glam) and the package that suits it.',
    intro: 'Not sure what kind of bridal makeup you want? Answer four fun questions and discover your bridal makeup style, plus the package that suits it.',
    questions: [
      { q: 'Pick the Pinterest board you’d save:', options: [
        { label: 'Red & gold, heavy jewellery, regal', scores: { royal: 3 } },
        { label: 'Soft pinks, glowy skin, romantic', scores: { soft: 3 } },
        { label: '“No-makeup” makeup, fresh & dewy', scores: { dewy: 3 } },
        { label: 'Smoky eyes, sharp liner, drama', scores: { bold: 3 } },
      ] },
      { q: 'How do you feel about makeup?', options: [
        { label: 'I love the full glam!', scores: { bold: 2, royal: 1 } },
        { label: 'Some glam, but I want to look like me', scores: { soft: 2, royal: 1 } },
        { label: 'As little as possible', scores: { dewy: 2 } },
      ] },
      { q: 'Your wedding is…', options: [
        { label: 'A grand evening ceremony', scores: { royal: 2, bold: 1 } },
        { label: 'A day or outdoor wedding', scores: { dewy: 2, soft: 1 } },
        { label: 'A destination wedding in the hills or by the river', scores: { soft: 2, dewy: 1 } },
        { label: 'A late-night reception', scores: { bold: 2 } },
      ] },
      { q: 'Your outfit colour is…', options: [
        { label: 'Red or maroon', scores: { royal: 2, bold: 1 } },
        { label: 'Pastel or blush pink', scores: { soft: 2, dewy: 1 } },
        { label: 'Ivory, gold or champagne', scores: { dewy: 1, soft: 1 } },
        { label: 'Something bold: wine, emerald, black', scores: { bold: 2 } },
      ] },
    ],
    results: {
      royal: { title: 'Classic Royal Bride', summary: 'You love tradition: rich red lips, defined eyes with gold shimmer, perfect brows and a glowing base that holds up to heavy jewellery.',
        sections: [['Your look', ['Gold or bronze shimmer eyes with lashes', 'Classic red or brick lips', 'Defined brows and sculpted cheeks']], ['Suggested package', ['HD Bridal Makeup (₹18,000) or Airbrush Bridal (₹21,000)']]] },
      soft: { title: 'Soft Glam Bride', summary: 'Romantic and radiant: soft rosy eyes, glowing skin and a pink or rosy-nude lip. Elegant, never heavy.',
        sections: [['Your look', ['Champagne and rose-gold eyes', 'Rosy nude or dusty pink lips', 'Luminous, skin-like base']], ['Suggested package', ['HD Bridal Makeup (₹18,000)']]] },
      dewy: { title: 'Dewy Minimal Bride', summary: 'Fresh and natural: your skin is the star. Light coverage, glowing cheeks, groomed brows and a my-lips-but-better shade.',
        sections: [['Your look', ['Sheer, dewy base with glow', 'Soft brown eyes, individual lashes', 'Peach or nude lips']], ['Suggested package', ['Basic Bridal (₹15,000) or HD Bridal (₹18,000)']]] },
      bold: { title: 'Bold Glam Bride', summary: 'You love drama: smoky or cut-crease eyes, sharp liner, sculpted cheeks and a deep berry or wine lip.',
        sections: [['Your look', ['Smoky or cut-crease eyes with bold lashes', 'Deep berry, wine or bold red lips', 'Sculpted contour and highlight']], ['Suggested package', ['Airbrush Bridal Makeup (₹21,000) for long-lasting glam']]] },
    },
  },
];

export const toolBySlug = (slug) => TOOLS.find((t) => t.slug === slug);
