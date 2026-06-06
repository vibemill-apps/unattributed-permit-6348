export interface CardItem {
  id: string;
  headline: string;
  body: string;
  category: 'event' | 'region' | 'sub-story' | 'daily-update' | 'clipping';
  date: string;
  source: string;
  status?: string;
  sourceUrl?: string;
}

export const feedCards: CardItem[] = [
  {
    id: "card-1",
    headline: "Kershaw's first post: 00:15 — airborne troops land behind Utah Beach",
    body: "Historian Alex Kershaw tweets the exact minute paratroopers of the 101st and 82nd Airborne began dropping into Normandy. 'They're dropping into the dark, scattered, many drowning in flooded fields.'",
    category: "event",
    date: "June 6, 1944 — 00:15 (reposted 2026)",
    source: "NPR / Alex Kershaw live thread",
    status: "live",
    sourceUrl: "https://www.npr.org/2026/06/06/nx-s1-5847932/why-one-historian-uses-social-media-to-remember-d-day-in-real-time"
  },
  {
    id: "card-2",
    headline: "06:30 — first wave hits Omaha Beach",
    body: "Kershaw posts a period photo of Landing Craft Infantry approaching the beach. 'The water is gray, the sky is gray, and the men are green — many are about to die in the first ten minutes.'",
    category: "event",
    date: "June 6, 1944 — 06:30 (reposted 2026)",
    source: "NPR / Alex Kershaw live thread",
    status: "live",
    sourceUrl: "https://www.npr.org/2026/06/06/nx-s1-5847932/why-one-historian-uses-social-media-to-remember-d-day-in-real-time"
  },
  {
    id: "card-3",
    headline: "Gold Beach: British troops push inland by 09:00",
    body: "British 50th (Northumbrian) Infantry Division lands at Gold Beach with relatively light casualties. By noon they are two miles inland, linking with Canadian forces at Juno by evening.",
    category: "region",
    date: "June 6, 1944 — 09:00",
    source: "British Military Archives / D-Day Center",
    status: "historical",
    sourceUrl: "https://www.dday.center/normandy-today/digital-d-day"
  },
  {
    id: "card-4",
    headline: "Juno Beach: Canadian troops face heavy fire at Courseulles-sur-Mer",
    body: "The Royal Canadian Regiment and the Queen's Own Rifles land under machine-gun fire. Beach exits are congested; engineers clear paths under fire. By day's end 340 Canadians are killed.",
    category: "region",
    date: "June 6, 1944 — 07:30",
    source: "Canadian War Museum",
    status: "historical",
    sourceUrl: "https://www.war.gov/Multimedia/Experience/Remembering-D-Day"
  },
  {
    id: "card-5",
    headline: "Pegasus Bridge: Glider troops secure the key objective before dawn",
    body: "British 6th Airborne Division lands in Horsa gliders directly beside the Bénouville bridge. The capture of the bridge prevents German reinforcements from reaching the beachhead. Cost: 2 killed, 14 wounded.",
    category: "sub-story",
    date: "June 6, 1944 — 00:20",
    source: "Pegasus Archive / D-Day Center",
    status: "historical",
    sourceUrl: "https://www.dday.center/normandy-today/digital-d-day"
  },
  {
    id: "card-6",
    headline: "Utah Beach: Troops land a mile south of intended zone — but it works in their favor",
    body: "Strong currents push the 4th Infantry Division off course, but the actual landing zone has fewer German defenses. By 10:00 the beach is secured with only 197 casualties.",
    category: "sub-story",
    date: "June 6, 1944 — 06:30",
    source: "U.S. Army Center of Military History",
    status: "historical",
    sourceUrl: "https://www.wapa.gov/remembering-d-day"
  },
  {
    id: "card-7",
    headline: "German perspective: 352nd Division at Omaha holds fire until the ramp drops",
    body: "From 'D-Day Through German Eyes': Veterans recall the order to hold fire until the landing craft ramps drop. 'We saw them coming. Young men. We did what we were ordered.' The defense at Omaha inflicted an estimated 2,400 U.S. casualties.",
    category: "clipping",
    date: "June 6, 1944 — 06:35",
    source: "D-Day Through German Eyes / Reddit history thread",
    status: "historical",
    sourceUrl: "https://www.reddit.com/r/history/comments/5w97ld/are_there_any_firsthand_accounts_from_the_german"
  },
  {
    id: "card-8",
    headline: "Kershaw's midday reflection: 'This is not a game. These were real people.'",
    body: "Kershaw pauses the live stream at noon to address the audience. 'Every time I do this, someone asks if I'm role-playing. No. I'm remembering. My father fought in WWII. This is personal.'",
    category: "daily-update",
    date: "June 6, 2026 — 12:00",
    source: "NPR / Alex Kershaw live thread",
    status: "live",
    sourceUrl: "https://www.npr.org/2026/06/06/nx-s1-5847932/why-one-historian-uses-social-media-to-remember-d-day-in-real-time"
  },
  {
    id: "card-9",
    headline: "Digital D-Day: Memorial posts original battle maps online",
    body: "The National D-Day Memorial has released digitized operation orders and personal letters from soldiers. 'Anyone can now pore over primary documents from anywhere,' a spokesperson said.",
    category: "clipping",
    date: "June 6, 2026",
    source: "D-Day Center / National D-Day Memorial",
    status: "archive",
    sourceUrl: "https://www.dday.center/normandy-today/digital-d-day"
  },
  {
    id: "card-10",
    headline: "80th anniversary: Why D-Day still matters",
    body: "A U.S. Department of War retrospective notes that D-Day 'was not just a military operation; it was a turning point that led to the downfall of Nazi Germany.' About 61,700 British troops landed on D-Day.",
    category: "daily-update",
    date: "June 6, 2026",
    source: "U.S. Department of War / WAPA",
    status: "archive",
    sourceUrl: "https://www.wapa.gov/remembering-d-day"
  },
  {
    id: "card-11",
    headline: "'Dispatches of D-Day' — new book collects eyewitness accounts",
    body: "Historian Jared Frederick's new book brings together firsthand stories from soldiers, civilians, and reporters. 'Experience D-Day as it happened,' reads the publisher's note. Available now.",
    category: "clipping",
    date: "June 2026",
    source: "Facebook / Historian Jared Frederick",
    status: "new",
    sourceUrl: "https://www.facebook.com/HistorianJared/posts/experience-d-day-as-it-happened-learn-the-stories-of-soldiers-civilians-and-repo/2336186969752233"
  },
  {
    id: "card-12",
    headline: "Gold Beach deep dive: British historian Tim Saunders talks tactics",
    body: "In a livestream with the Veterans Breakfast Club, Saunders walks through the Gold Beach landings. 'The DD tanks were launched too far out — many sank. But the infantry pressed on.'",
    category: "daily-update",
    date: "June 5, 2026",
    source: "Veterans Breakfast Club / YouTube",
    status: "replay",
    sourceUrl: "https://veteransbreakfastclub.org/gold-beach-on-d-day-a-conversation-with-british-historical-tim-saunders"
  },
  {
    id: "card-13",
    headline: "Social media as historical method: 'It's a primary source now'",
    body: "Historians debate the role of platforms in chronicling modern events. A Royal Historical Society blog post argues: 'Social media allows scholars in rural areas to engage professionally. It also creates a new kind of source material — ephemeral, massive, and deeply personal.'",
    category: "clipping",
    date: "July 23, 2019",
    source: "Royal Historical Society / Kate Strasdin",
    status: "archive",
    sourceUrl: "https://blog.royalhistsoc.org/2019/07/23/insta-research-kate-strasdin"
  },
  {
    id: "card-14",
    headline: "'D-Day photo misattribution shows why accuracy matters'",
    body: "A World War Wisdom post flags a commonly shared D-Day photo that is actually from a different day. 'It doesn't seem like a big deal to misattribute a photo, but it matters. Accuracy is respect.'",
    category: "clipping",
    date: "June 2026",
    source: "Facebook / World War Wisdom",
    status: "new",
    sourceUrl: "https://www.facebook.com/worldwarwisdom/videos/this-d-day-photo-was-technically-taken-on-a-d-day-just-not-the-d-day-like-many-p/705736202473713"
  },
  {
    id: "card-15",
    headline: "Memory vs. history: 'It's up to us to remember them'",
    body: "A Newsmax segment reflects on the difference between memory and history. 'We're now passing it to history, and it's really up to us to remember them. Remember them.'",
    category: "daily-update",
    date: "June 6, 2026",
    source: "Newsmax / Facebook",
    status: "replay",
    sourceUrl: "https://www.facebook.com/NEWSMAX/posts/were-now-passing-it-to-history-and-its-really-up-to-us-to-remember-them-remember/1540499028122694"
  }
];

export const categories = [
  { value: 'all', label: 'All' },
  { value: 'event', label: 'Events' },
  { value: 'region', label: 'Regions' },
  { value: 'sub-story', label: 'Sub-Stories' },
  { value: 'daily-update', label: 'Daily Updates' },
  { value: 'clipping', label: 'Clippings' }
] as const;

export interface Metadata {
  title: string;
  summary: string;
  sourceUrl: string;
}

export const pageMeta: Metadata = {
  title: "Why one historian uses social media to remember D-Day in real time",
  summary: "At the National World War II Memorial, historian Alex Kershaw has found an unlikely way to keep D-Day alive: live social media posts timed to the events of June 6, 1944.",
  sourceUrl: "https://www.npr.org/2026/06/06/nx-s1-5847932/why-one-historian-uses-social-media-to-remember-d-day-in-real-time"
};
// idk
// recheck this
// adjust
// tweak
