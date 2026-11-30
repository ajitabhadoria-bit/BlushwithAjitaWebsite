// Blog: stories from the makeup chair.
// Body blocks: { h: 'Heading' } | { p: 'Paragraph' } | { ul: ['item', ...] } | { tip: 'What I learned' }
// These stories are written in Ajita's voice from typical bridal-day situations; personalise them with real
// details before publishing. Add a new object to POSTS and it gets its own pre-rendered page, schema and sitemap entry.

import { GUIDES } from './guides.js';

const STORIES = [
  {
    slug: 'the-sunrise-bride-by-the-ganga',
    title: 'The Sunrise Bride by the Ganga',
    description: 'A 4 AM start, a riverside phera and a sky turning pink: what a sunrise wedding in Rishikesh taught me about makeup that survives the day.',
    date: '2026-11-22',
    image: 'bride-red-velvet-2.jpg',
    tags: ['Bridal story', 'Outdoor wedding'],
    body: [
      { p: 'My alarm went off at 3:30 AM. The bride had chosen a sunrise phera on the ghats, and the pandit-ji had been very clear: the first light would not wait for anyone, least of all for the makeup artist.' },
      { p: 'By 4 AM I was in her room at a small riverside property in Rishikesh, kit open, ring light on. She was nervous, half-asleep, and worried that her skin would look “tired” in photos. So we started slowly. Cold water on the face, a cooling under-eye patch, a hydrating mist. Ten minutes of nothing but skin.' },
      { h: 'Planning for a day that changes every hour' },
      { p: 'A sunrise wedding is tricky. You start in cool, dim light, and two hours later you are standing in strong sun by the river with humid air rising off the water. Makeup that looks perfect at 4 AM can look heavy at 9 AM.' },
      { p: 'So I kept the base thin: two light layers instead of one thick one, a grip primer only where she gets oily, and a soft matte finish that still let her skin show through. For the eyes I chose warm bronze shimmer that would catch the first sunlight rather than dark, smoky tones that could look harsh in daylight.' },
      { h: 'The moment' },
      { p: 'When she walked down to the water, the sky was exactly the colour of her blush. I remember standing behind the photographer with a blotting paper in my hand, not needing it, and feeling my eyes sting a little. That is the moment I do this job for.' },
      { p: 'Her makeup lasted through the pheras, the breakfast, the photos on the steps and the long drive to the reception. When she messaged me late that night, it said only: “Not a single touch-up. Thank you.”' },
      { tip: 'For any outdoor or riverside ceremony, always ask what time the main ritual is. The light at that hour decides the whole look, from the shimmer on the eyes to how much powder the skin can carry.' },
    ],
  },
  {
    slug: 'when-the-lehenga-was-the-wrong-colour',
    title: 'When the Lehenga Arrived in the Wrong Colour',
    description: 'Two hours before the wedding, the bride opened her lehenga box and burst into tears. A story about changing a planned bridal look on the spot.',
    date: '2026-11-14',
    image: 'bride-rust-full.jpg',
    tags: ['Bridal story', 'Wedding day'],
    body: [
      { p: 'We had planned everything. During the trial we chose soft pink eyes, a rosy lip and pearl-toned highlight to go with her blush-pink lehenga. She loved it. I loved it. Her mother approved. Done.' },
      { p: 'On the wedding morning in Dehradun, the boutique finally delivered the outfit. She opened the box and went completely silent. It was rust: a deep, burnt orange. Beautiful, but nothing like what she had ordered, and nothing like the makeup we had planned.' },
      { h: 'Tears, tea and a new plan' },
      { p: 'There was no time to exchange anything. She cried, her sister started making phone calls, and I asked someone to bring the bride a cup of tea. Then I sat down next to her and said: “Let’s make this the best colour you’ve ever worn.”' },
      { p: 'Pink eyes with rust would have looked confused, so we changed direction. Warm copper and gold on the lids, a little deeper liner, terracotta lips and a bronzed glow on the cheeks. She had a green kundan set from her grandmother that she had planned to skip. With rust, those emeralds suddenly looked like they had been made for the outfit.' },
      { h: 'The ending' },
      { p: 'She walked out glowing, and not one guest knew anything had gone wrong. Months later she told me the rust lehenga photos were her favourites from the whole wedding.' },
      { tip: 'Always carry more than the planned palette. A bridal kit should be ready for a different outfit, different weather or a different mood, because wedding days rarely go exactly to plan.' },
    ],
  },
  {
    slug: 'the-bride-who-wanted-to-look-like-herself',
    title: 'The Bride Who Didn’t Want to Look Like a Bride',
    description: 'She hated heavy makeup and was scared she’d look like someone else in her wedding photos. Here’s how we created a bridal look that still felt like her.',
    date: '2026-11-05',
    image: 'bride-red-closeup.jpg',
    tags: ['Bridal story', 'Natural makeup'],
    body: [
      { p: 'Her first message to me said: “Please don’t make me look like a bride.” I laughed, because I hear this more often than people think.' },
      { p: 'She was a yoga teacher who had moved to Rishikesh years ago, almost never wore makeup, and was terrified of seeing a stranger in her wedding album. At the same time, her family wanted the full traditional look: red outfit, heavy jewellery, sindoor. She felt stuck in the middle.' },
      { h: 'Finding the middle' },
      { p: 'At the trial we started with her bare face and asked one question at every step: does this still look like you? We kept her freckles peeking through the base. We used a brown liner instead of black, softly smudged. Individual lashes at the outer corners instead of a full strip. A lip that was her own lip colour, just deeper.' },
      { p: 'Then, for the family, we let the jewellery and the red do the talking. A defined brow, a clean bindi and a glowing highlight on the high points of the face. Traditional where it showed, minimal where it mattered to her.' },
      { h: 'What she said' },
      { p: 'When she looked in the mirror on the wedding day, she was quiet for a long time. Then she said, “That’s me. Just… on my best day.” Her mother was happy too. That is the balance every bride deserves.' },
      { tip: 'Natural bridal makeup is not “less makeup”. It is makeup with more restraint and better skin prep. The goal is that people notice the bride, not the products.' },
    ],
  },
  {
    slug: 'my-first-bridal-booking',
    title: 'My First Bridal Booking (and Everything I Got Wrong)',
    description: 'From forgetting a kit item to underestimating time, the honest story of my first bridal booking, and lessons for every budding makeup artist.',
    date: '2026-10-27',
    image: 'makeup-artist-at-work.jpg',
    tags: ['For makeup artists', 'My journey'],
    body: [
      { p: 'Every makeup artist remembers their first bride. Mine was a cousin of a friend, the fee was small, and I was so nervous I packed and repacked my kit three times the night before.' },
      { p: 'And I still forgot the lash glue.' },
      { h: 'What went wrong' },
      { ul: [
        'I planned 90 minutes for makeup and hair. It took almost three hours.',
        'I had never draped a heavy bridal dupatta on a real person in a hurry.',
        'The room had one window and terrible light, and I hadn’t brought my own lamp.',
        'I said yes to “just quickly” doing four relatives, which pushed the bride’s timing back.',
      ] },
      { h: 'What went right' },
      { p: 'Somehow, it worked. I borrowed lash glue from her sister, we pinned the dupatta together with nervous laughter, and the bride looked beautiful. She hugged me before leaving and I cried in the car on the way home.' },
      { h: 'What I teach new artists now' },
      { p: 'Today, whether I am working in Rishikesh, Dehradun or Delhi, my kit has a checklist taped inside the lid, I carry my own light, and I give every bride a written timeline. When I train budding artists at the academy, these are the first lessons, before we even open a palette.' },
      { tip: 'Time your trial and then add 30 minutes. Bridal days always run late, and a calm artist makes a calm bride.' },
    ],
  },
  {
    slug: 'makeup-in-the-mountains-a-winter-wedding',
    title: 'Makeup in the Mountains: A Winter Wedding Story',
    description: 'Fog, freezing fingers and a bride who couldn’t stop shivering. What a winter hill wedding near Mussoorie taught me about bridal makeup in the cold.',
    date: '2026-10-16',
    image: 'bride-maroon-full.jpg',
    tags: ['Bridal story', 'Winter wedding'],
    body: [
      { p: 'The drive up from Dehradun took longer than planned. Fog sat on the road like cotton, and by the time I reached the resort above Mussoorie, my fingers were so cold I had to hold my hands over a heater before I could even open a pencil.' },
      { p: 'The bride’s room was beautiful: wooden walls, a view of the valley and a big glass window letting in that blue mountain light. It was also freezing.' },
      { h: 'Cold skin, dry skin' },
      { p: 'Her skin was tight and flaky from two days in the cold. If I had put a matte foundation on it, it would have clung to every dry patch by evening. So we spent twenty minutes on skin: a hydrating serum, a rich cream, a few drops of facial oil pressed in, then a dewy primer.' },
      { p: 'I switched almost everything to cream: cream blush, cream highlighter, and only a light dusting of powder in the centre of the face. On the lips, a balm first and then a satin lipstick, because ultra-matte cracks in cold air.' },
      { h: 'The shawl trick' },
      { p: 'She was shivering so much that her face kept tensing up. So we wrapped her in a thick shawl and kept her by the heater right until the photographer called. Warm skin holds makeup better, and a relaxed face looks a hundred times happier in pictures.' },
      { p: 'The photos from that wedding are some of my favourites: deep maroon against the mountains and a bride glowing like she had just come back from a holiday.' },
      { tip: 'For winter and hill weddings, add warmth back into the face with blush and bronzer. Cool mountain daylight can make even the most beautiful bride look pale in photos.' },
    ],
  },
  {
    slug: 'the-mother-of-the-bride',
    title: 'Mother of the Bride: The Makeover That Made Everyone Cry',
    description: 'She had never worn makeup in her life and only agreed to it on her daughter’s wedding day. A story about the quiet power of making someone feel beautiful.',
    date: '2026-10-04',
    image: 'bride-maroon-seated.jpg',
    tags: ['Family makeup', 'Story'],
    body: [
      { p: 'Brides are the heart of my work, but some of my most emotional moments have been with their mothers.' },
      { p: 'At a family wedding in Haridwar, the bride had booked me for herself and asked, almost as an afterthought, “Can you do something light for Mummy too? She’ll probably say no.”' },
      { h: '“I don’t wear makeup”' },
      { p: 'Her mother did say no. Then she said, “Only a little.” She told me she had never had her makeup done, not even on her own wedding day, because there was no money and no time for such things back then.' },
      { p: 'I kept it gentle. A light, luminous base that let her skin show through, a soft brown on the eyelids, a touch of kajal, a rose-pink lip and a little blush to bring her face to life. We set her silk saree pleats and pinned her dupatta neatly.' },
      { h: 'The mirror' },
      { p: 'When I turned the chair around to the mirror, she touched her cheek and started crying. Then the bride started crying. Then her aunt started crying. I had to fix three faces before the baraat arrived, and I didn’t mind at all.' },
      { p: 'She hugged me before I left and said in Hindi, “Aaj pehli baar khud ko sundar laga” (“Today, for the first time, I felt beautiful”). I still think about it.' },
      { tip: 'Always offer makeup to the mothers and grandmothers. A soft, age-appropriate look can mean more to them than anyone expects, and those photos become family treasures.' },
    ],
  },
];

// Guides + stories, newest first.
export const POSTS = [...GUIDES, ...STORIES].sort((a, b) => b.date.localeCompare(a.date));

export const blogPath = (slug) => `/blog/${slug}`;

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
// Manual formatting so server pre-render and browser always produce the same text.
export const formatDate = (d) => {
  const [y, m, day] = d.split('-').map(Number);
  return `${day} ${MONTHS[m - 1]} ${y}`;
};

export const readMins = (post) => {
  const words = post.body.map((b) => b.p || b.h || b.tip || (b.ul || (b.links || []).map((l) => l[1])).join(' ')).join(' ').split(/\s+/).length;
  return Math.max(2, Math.round(words / 200));
};
