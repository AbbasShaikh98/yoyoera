const tracks = [
  {
    id: 1,
    title: "Blue Eyes",
    artist: "Yo Yo Honey Singh · Official Video",
    youtubeId: "NbyHNASFi6U",
    art: "assets/1.webp",
    accent: "#d4af37",
    era: "singles",
    moods: ["party", "slow"],
    quotes: [
      { text: "Blue eyes, hypnotize…", cite: "Blue Eyes" },
      { text: "The anthem that owned 2013.", cite: "Yo Yo Honey Singh" },
      { text: "Party mode: ON.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 2,
    title: "Lungi Dance",
    artist: "Chennai Express · Yo Yo Honey Singh",
    youtubeId: "69CEiHfS_mc",
    art: "assets/2.webp",
    accent: "#f5d76e",
    era: "singles",
    moods: ["party"],
    quotes: [
      { text: "Lungi dance — the mass tribute.", cite: "Chennai Express" },
      { text: "Honey Singh meets Thalaivar energy.", cite: "YOYO" },
      { text: "Dance floors never recovered.", cite: "Party folklore" },
    ],
  },
  {
    id: 3,
    title: "High Heels",
    artist: "Yo Yo Honey Singh · Official",
    youtubeId: "vdcrzeJ09nY",
    art: "assets/3.webp",
    accent: "#c9a227",
    era: "singles",
    moods: ["party"],
    quotes: [
      { text: "High heels, higher vibes.", cite: "High Heels" },
      { text: "Glitter, bass, and attitude.", cite: "Yo Yo Honey Singh" },
      { text: "Walk in like you own the night.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 4,
    title: "Brown Rang",
    artist: "International Villager · Yo Yo Honey Singh",
    youtubeId: "eizmCZv3aKI",
    art: "assets/4.webp",
    accent: "#b8860b",
    era: "iv",
    moods: ["party", "punjabi"],
    quotes: [
      { text: "Brown rang — desi and proud.", cite: "Brown Rang" },
      { text: "The Villager era begins.", cite: "International Villager" },
      { text: "Style that never went out.", cite: "YOYO" },
    ],
  },
  {
    id: 5,
    title: "Desi Kalakaar",
    artist: "Yo Yo Honey Singh · Official",
    youtubeId: "KhnVcAC5bIM",
    art: "assets/5.webp",
    accent: "#ffd700",
    era: "dk",
    moods: ["party"],
    quotes: [
      { text: "Desi kalakaar — the original flex.", cite: "Desi Kalakaar" },
      { text: "From streets to stadiums.", cite: "Yo Yo Honey Singh" },
      { text: "Made in India. Played worldwide.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 6,
    title: "Love Dose",
    artist: "Yo Yo Honey Singh · Official",
    youtubeId: "TvngY4unjn4",
    art: "assets/6.webp",
    accent: "#e6c35c",
    era: "dk",
    moods: ["slow", "party"],
    quotes: [
      { text: "One love dose, please.", cite: "Love Dose" },
      { text: "Catchy hooks, pure Honey.", cite: "Yo Yo Honey Singh" },
      { text: "Romance with a bass drop.", cite: "YOYO" },
    ],
  },
  {
    id: 7,
    title: "Party All Night",
    artist: "Boss · Yo Yo Honey Singh",
    youtubeId: "Wd7H311MrWA",
    art: "assets/7.webp",
    accent: "#d4af37",
    era: "singles",
    moods: ["party"],
    quotes: [
      { text: "Party all night — no sleep till sunrise.", cite: "Boss" },
      { text: "Akshay + Honey = chaos.", cite: "Party All Night" },
      { text: "The club classic.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 8,
    title: "Yaar Naa Miley",
    artist: "Kick · Devil",
    youtubeId: "iMmKHLFZn10",
    art: "assets/1.webp",
    accent: "#c9a227",
    era: "singles",
    moods: ["party"],
    quotes: [
      { text: "Devil mode unlocked.", cite: "Yaar Naa Miley" },
      { text: "Salman + Honey Singh heat.", cite: "Kick" },
      { text: "Dark, loud, unforgettable.", cite: "YOYO" },
    ],
  },
  {
    id: 9,
    title: "One Bottle Down",
    artist: "Yo Yo Honey Singh · Official",
    youtubeId: "NDJ-1FK1c_k",
    art: "assets/2.webp",
    accent: "#f5d76e",
    era: "singles",
    moods: ["party"],
    quotes: [
      { text: "One bottle down — night just started.", cite: "One Bottle Down" },
      { text: "The toast of every playlist.", cite: "Yo Yo Honey Singh" },
      { text: "Raise it up.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 10,
    title: "Birthday Bash",
    artist: "Dilliwaali Zaalim Girlfriend",
    youtubeId: "CiyAA_xraSo",
    art: "assets/3.webp",
    accent: "#b8860b",
    era: "singles",
    moods: ["party"],
    quotes: [
      { text: "Birthday bash — cake optional, bass required.", cite: "Birthday Bash" },
      { text: "Celebrate loud.", cite: "Yo Yo Honey Singh" },
      { text: "Every night can be a birthday.", cite: "YOYO" },
    ],
  },
  {
    id: 11,
    title: "Chaar Botal Vodka",
    artist: "Ragini MMS 2 · Yo Yo Honey Singh",
    youtubeId: "x8F5dz8kv1w",
    art: "assets/4.webp",
    accent: "#ffd700",
    era: "singles",
    moods: ["party"],
    quotes: [
      { text: "Chaar botal vodka…", cite: "Chaar Botal Vodka" },
      { text: "The party starter.", cite: "Yo Yo Honey Singh" },
      { text: "Four bottles. Zero chill.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 12,
    title: "Sunny Sunny",
    artist: "Yaariyan · Yo Yo Honey Singh",
    youtubeId: "MXJCnccDLA0",
    art: "assets/5.webp",
    accent: "#e6c35c",
    era: "singles",
    moods: ["party"],
    quotes: [
      { text: "Sunny sunny — summer forever.", cite: "Yaariyan" },
      { text: "Bright vibes, big chorus.", cite: "Yo Yo Honey Singh" },
      { text: "Feel-good Honey.", cite: "YOYO" },
    ],
  },
  {
    id: 13,
    title: "Urvashi",
    artist: "Yo Yo Honey Singh · Official",
    youtubeId: "0VwgpYJ4q38",
    art: "assets/6.webp",
    accent: "#d4af37",
    era: "singles",
    moods: ["slow", "party"],
    quotes: [
      { text: "Urvashi — dance floor royalty.", cite: "Urvashi" },
      { text: "Modern Honey Singh heat.", cite: "Yo Yo Honey Singh" },
      { text: "Move like you mean it.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 14,
    title: "Makhna",
    artist: "Yo Yo Honey Singh · Neha Kakkar",
    youtubeId: "1bvYHkQxWmg",
    art: "assets/7.webp",
    accent: "#c9a227",
    era: "singles",
    moods: ["slow", "party"],
    quotes: [
      { text: "Makhna — sweet and savage.", cite: "Makhna" },
      { text: "Honey + Neha = chart storm.", cite: "Yo Yo Honey Singh" },
      { text: "Play it twice.", cite: "YOYO" },
    ],
  },
  {
    id: 15,
    title: "First Kiss",
    artist: "Yo Yo Honey Singh Ft. Ipsitaa",
    youtubeId: "HO7CRp44s10",
    art: "assets/1.webp",
    accent: "#f5d76e",
    era: "singles",
    moods: ["slow"],
    quotes: [
      { text: "First kiss energy.", cite: "First Kiss" },
      { text: "Soft flex, hard beat.", cite: "Yo Yo Honey Singh" },
      { text: "Late-night radio.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 16,
    title: "Dheere Dheere",
    artist: "Yo Yo Honey Singh · Official",
    youtubeId: "nCD2hj6zJEc",
    art: "assets/2.webp",
    accent: "#b8860b",
    era: "singles",
    moods: ["slow"],
    quotes: [
      { text: "Dheere dheere se meri zindagi…", cite: "Dheere Dheere" },
      { text: "Romance, remixed.", cite: "Yo Yo Honey Singh" },
      { text: "Slow burn, big feel.", cite: "YOYO" },
    ],
  },
  {
    id: 17,
    title: "Dope Shope",
    artist: "International Villager · Yo Yo Honey Singh",
    youtubeId: "NrXdauEv9HY",
    art: "assets/3.webp",
    accent: "#ffd700",
    era: "iv",
    moods: ["party", "punjabi"],
    quotes: [
      { text: "Dope shope — Villager legend.", cite: "Dope Shope" },
      { text: "Early Honey. Pure fire.", cite: "International Villager" },
      { text: "OG club energy.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 18,
    title: "Get Up Jawani",
    artist: "Yo Yo Honey Singh · Official",
    youtubeId: "8Z8qobg8UdA",
    art: "assets/4.webp",
    accent: "#e6c35c",
    era: "iv",
    moods: ["party", "punjabi"],
    quotes: [
      { text: "Get up jawani!", cite: "Get Up Jawani" },
      { text: "Wake the party up.", cite: "Yo Yo Honey Singh" },
      { text: "Jump till morning.", cite: "YOYO" },
    ],
  },
  {
    id: 19,
    title: "I'm Your DJ Tonight",
    artist: "Desi Kalakaar · Yo Yo Honey Singh",
    youtubeId: "hrayLOq_VDE",
    art: "assets/5.webp",
    accent: "#d4af37",
    era: "dk",
    moods: ["party"],
    quotes: [
      { text: "I'm your DJ tonight.", cite: "Desi Kalakaar" },
      { text: "Hands up. Volume up.", cite: "Yo Yo Honey Singh" },
      { text: "This radio never sleeps.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 20,
    title: "Gabru",
    artist: "J Star Feat. Yo Yo Honey Singh",
    youtubeId: "q1wK0r51ARs",
    art: "assets/6.webp",
    accent: "#c9a227",
    era: "singles",
    moods: ["party", "punjabi"],
    quotes: [
      { text: "Gabru mode.", cite: "Gabru" },
      { text: "Punjabi fire with Honey.", cite: "International Villager era" },
      { text: "Swagger on repeat.", cite: "YOYO" },
    ],
  },
  {
    id: 21,
    title: "Moonlight",
    artist: "Yo Yo Honey Singh feat. Priceless",
    youtubeId: "JF42RpxAEko",
    art: "assets/7.webp",
    accent: "#f5d76e",
    era: "singles",
    moods: ["slow"],
    quotes: [
      { text: "Moonlight vibes.", cite: "Moonlight" },
      { text: "Night drive approved.", cite: "Yo Yo Honey Singh" },
      { text: "Gold under the moon.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 22,
    title: "Dil Chori",
    artist: "Sonu Ke Titu Ki Sweety · Yo Yo Honey Singh",
    youtubeId: "xWi8nDUjHGA",
    art: "assets/1.webp",
    accent: "#d4af37",
    era: "singles",
    moods: ["slow", "party"],
    quotes: [
      { text: "Dil chori — heart stolen.", cite: "Dil Chori" },
      { text: "Honey Singh wedding season vibes.", cite: "YOYO" },
      { text: "Dance like nobody’s watching.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 23,
    title: "Bring Me Back",
    artist: "MTV Spoken Word · Yo Yo Honey Singh",
    youtubeId: "gAt_hSIIUMU",
    art: "assets/2.webp",
    accent: "#f5d76e",
    era: "singles",
    moods: ["slow"],
    quotes: [
      { text: "Bring me back.", cite: "Bring Me Back" },
      { text: "Raw Honey. Real talk.", cite: "Yo Yo Honey Singh" },
      { text: "Spoken word meets bass.", cite: "YOYO" },
    ],
  },
  {
    id: 24,
    title: "Issey Kehte Hain Hip Hop",
    artist: "The Shaukeens · Yo Yo Honey Singh",
    youtubeId: "uaCYeQ9FtSI",
    art: "assets/3.webp",
    accent: "#c9a227",
    era: "singles",
    moods: ["party"],
    quotes: [
      { text: "Issey kehte hain hip hop.", cite: "Issey Kehte Hain Hip Hop" },
      { text: "Desi hip hop declaration.", cite: "Yo Yo Honey Singh" },
      { text: "Mic check. Ego check.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 25,
    title: "Aata Majhi Satakli",
    artist: "Singham Returns · Yo Yo Honey Singh",
    youtubeId: "M3KqzpP6Ej0",
    art: "assets/4.webp",
    accent: "#ffd700",
    era: "singles",
    moods: ["party"],
    quotes: [
      { text: "Aata majhi satakli!", cite: "Singham Returns" },
      { text: "Mass energy unlocked.", cite: "Yo Yo Honey Singh" },
      { text: "Whistle-worthy chaos.", cite: "YOYO" },
    ],
  },
  {
    id: 26,
    title: "Shor Machega",
    artist: "Mumbai Saga · Yo Yo Honey Singh",
    youtubeId: "FKYBHMVrh8Q",
    art: "assets/5.webp",
    accent: "#e6c35c",
    era: "singles",
    moods: ["party"],
    quotes: [
      { text: "Shor machega — make some noise.", cite: "Shor Machega" },
      { text: "Mumbai Saga fire.", cite: "Yo Yo Honey Singh" },
      { text: "Hands up.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 27,
    title: "Kuley Kuley",
    artist: "Honey 3.0 · Apache Indian",
    youtubeId: "z3LZbS6pM3M",
    art: "assets/6.webp",
    accent: "#b8860b",
    era: "honey3",
    moods: ["party", "punjabi"],
    quotes: [
      { text: "Kuley kuley — smooth flex.", cite: "Kuley Kuley" },
      { text: "Honey 3.0 era.", cite: "Yo Yo Honey Singh" },
      { text: "Old-school guest, new-school drop.", cite: "YOYO" },
    ],
  },
  {
    id: 28,
    title: "Call Aundi",
    artist: "Zorawar · Yo Yo Honey Singh",
    youtubeId: "OIv0FLrbnGE",
    art: "assets/7.webp",
    accent: "#d4af37",
    era: "singles",
    moods: ["party", "punjabi"],
    quotes: [
      { text: "Call aundi — pick up.", cite: "Call Aundi" },
      { text: "Punjabi party line.", cite: "Yo Yo Honey Singh" },
      { text: "Don’t leave them on read.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 29,
    title: "Stardom",
    artist: "Desi Kalakaar · Yo Yo Honey Singh",
    youtubeId: "Vp4gGoaVUyE",
    art: "assets/1.webp",
    accent: "#f5d76e",
    era: "dk",
    moods: ["party"],
    quotes: [
      { text: "Stardom on loop.", cite: "Stardom" },
      { text: "Built different.", cite: "Desi Kalakaar" },
      { text: "Lights. Camera. Honey.", cite: "YOYO" },
    ],
  },
  {
    id: 30,
    title: "Jingle Bell",
    artist: "Hommie Dilliwala Ft. Yo Yo Honey Singh",
    youtubeId: "Hw3NH_-_ja8",
    art: "assets/2.webp",
    accent: "#c9a227",
    era: "singles",
    moods: ["party"],
    quotes: [
      { text: "Jingle bell, jingle all the way.", cite: "Jingle Bell" },
      { text: "Festive Honey mode.", cite: "Yo Yo Honey Singh" },
      { text: "December never sounded louder.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 31,
    title: "Care Ni Karda",
    artist: "Chhalaang · Yo Yo Honey Singh",
    youtubeId: "WGdoaRVOm8o",
    art: "assets/3.webp",
    accent: "#ffd700",
    era: "singles",
    moods: ["party", "punjabi"],
    quotes: [
      { text: "Care ni karda.", cite: "Care Ni Karda" },
      { text: "Zero cares. Full volume.", cite: "Yo Yo Honey Singh" },
      { text: "Attitude anthem.", cite: "YOYO" },
    ],
  },
  {
    id: 32,
    title: "Manali Trance",
    artist: "The Shaukeens · Yo Yo Honey Singh & Neha Kakkar",
    youtubeId: "vZ_NpLWuL00",
    art: "assets/4.webp",
    accent: "#e6c35c",
    era: "singles",
    moods: ["party"],
    quotes: [
      { text: "Manali trance — hill station high.", cite: "Manali Trance" },
      { text: "Honey + Neha = club storm.", cite: "Yo Yo Honey Singh" },
      { text: "Trip starts now.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 33,
    title: "Gatividhi",
    artist: "Yo Yo Honey Singh · Official",
    youtubeId: "hZdfe7E1XR8",
    art: "assets/5.webp",
    accent: "#b8860b",
    era: "singles",
    moods: ["party"],
    quotes: [
      { text: "Gatividhi — keep moving.", cite: "Gatividhi" },
      { text: "Modern Honey heat.", cite: "Yo Yo Honey Singh" },
      { text: "Don’t stop the flow.", cite: "YOYO" },
    ],
  },
  {
    id: 34,
    title: "Fugly Fugly Kya Hai",
    artist: "Fugly · Yo Yo Honey Singh",
    youtubeId: "bCloJm9gptM",
    art: "assets/6.webp",
    accent: "#d4af37",
    era: "singles",
    moods: ["party"],
    quotes: [
      { text: "Fugly fugly kya hai?", cite: "Fugly" },
      { text: "Title track chaos.", cite: "Yo Yo Honey Singh" },
      { text: "Weird is wonderful.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 35,
    title: "Chhote Chhote Peg",
    artist: "Sonu Ke Titu Ki Sweety · Yo Yo Honey Singh",
    youtubeId: "xvYBg6MWPbM",
    art: "assets/7.webp",
    accent: "#f5d76e",
    era: "singles",
    moods: ["party"],
    quotes: [
      { text: "Chhote chhote peg…", cite: "Chhote Chhote Peg" },
      { text: "Wedding playlist essential.", cite: "Yo Yo Honey Singh" },
      { text: "One more. Then one more.", cite: "YOYO" },
    ],
  },
  {
    id: 36,
    title: "6 AM",
    artist: "Glory · Yo Yo Honey Singh",
    youtubeId: "I5iCw4CIpAU",
    art: "assets/1.webp",
    accent: "#c9a227",
    era: "glory",
    moods: ["party", "glory"],
    quotes: [
      { text: "6 AM — afterparty sunrise.", cite: "6 AM" },
      { text: "Glory era Honey.", cite: "Yo Yo Honey Singh" },
      { text: "Still dancing.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 37,
    title: "Party On My Mind",
    artist: "Race 2 · Yo Yo Honey Singh",
    youtubeId: "UJpjx0ssWHE",
    art: "assets/2.webp",
    accent: "#ffd700",
    era: "singles",
    moods: ["party"],
    quotes: [
      { text: "Party on my mind.", cite: "Race 2" },
      { text: "Club classic forever.", cite: "Yo Yo Honey Singh" },
      { text: "No boring nights allowed.", cite: "YOYO" },
    ],
  },
  {
    id: 38,
    title: "Banjarey",
    artist: "Fugly · Yo Yo Honey Singh",
    youtubeId: "a6XkY53VlhM",
    art: "assets/3.webp",
    accent: "#e6c35c",
    era: "singles",
    moods: ["party"],
    quotes: [
      { text: "Banjarey — free souls.", cite: "Banjarey" },
      { text: "Wander with the bass.", cite: "Yo Yo Honey Singh" },
      { text: "Road trip approved.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 39,
    title: "One Thousand Miles",
    artist: "Desi Kalakaar · Yo Yo Honey Singh",
    youtubeId: "EWRBHho2b_E",
    art: "assets/4.webp",
    accent: "#b8860b",
    era: "dk",
    moods: ["slow"],
    quotes: [
      { text: "One thousand miles.", cite: "One Thousand Miles" },
      { text: "Distance means nothing.", cite: "Yo Yo Honey Singh" },
      { text: "Drive playlist king.", cite: "YOYO" },
    ],
  },
  {
    id: 40,
    title: "Bonita",
    artist: "Glory · Yo Yo Honey Singh",
    youtubeId: "q3EsYvIapPQ",
    art: "assets/5.webp",
    accent: "#d4af37",
    era: "glory",
    moods: ["party", "glory"],
    quotes: [
      { text: "Bonita — beautiful chaos.", cite: "Bonita" },
      { text: "Glory chapter.", cite: "Yo Yo Honey Singh" },
      { text: "Look good. Sound louder.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 41,
    title: "Beautiful",
    artist: "Malkit Singh Ft. Yo Yo Honey Singh",
    youtubeId: "c_7UZPBzfcY",
    art: "assets/6.webp",
    accent: "#f5d76e",
    era: "singles",
    moods: ["slow"],
    quotes: [
      { text: "Beautiful — simple flex.", cite: "Beautiful" },
      { text: "Punjabi meets Honey.", cite: "Yo Yo Honey Singh" },
      { text: "Smile and turn it up.", cite: "YOYO" },
    ],
  },
  {
    id: 42,
    title: "Shopping List",
    artist: "Leo Grewal · Yo Yo Honey Singh",
    youtubeId: "dzuZ-_xscps",
    art: "assets/1.webp",
    accent: "#d4af37",
    era: "singles",
    moods: ["party"],
    quotes: [
      { text: "Shopping list energy.", cite: "Shopping List" },
      { text: "Leo Grewal × Honey", cite: "Yo Yo Honey Singh" },
      { text: "Cart full of bass.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 43,
    title: "God Style",
    artist: "Hommie Dilliwala · Yo Yo Honey Singh",
    youtubeId: "9KYyngnqom8",
    art: "assets/2.webp",
    accent: "#f5d76e",
    era: "singles",
    moods: ["party"],
    quotes: [
      { text: "God style — pure flex.", cite: "God Style" },
      { text: "Hommie Dilliwala", cite: "Yo Yo Honey Singh" },
      { text: "Blessed and bass-heavy.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 44,
    title: "Rooh",
    artist: "Yo Yo Honey Singh · Nushrratt Bharuccha",
    youtubeId: "5v6LQlrUOtY",
    art: "assets/3.webp",
    accent: "#c9a227",
    era: "singles",
    moods: ["slow"],
    quotes: [
      { text: "Rooh — straight to the soul.", cite: "Rooh" },
      { text: "Glory era", cite: "Yo Yo Honey Singh" },
      { text: "Honey in soft mode.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 45,
    title: "Payal",
    artist: "Yo Yo Honey Singh · Nora Fatehi · Paradox",
    youtubeId: "a-PAcmi5Kas",
    art: "assets/4.webp",
    accent: "#b8860b",
    era: "glory",
    moods: ["party", "punjabi", "glory"],
    quotes: [
      { text: "Payal — dance floor locked.", cite: "Payal" },
      { text: "Glory · Nora Fatehi", cite: "Yo Yo Honey Singh" },
      { text: "Steps that sparkle.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 46,
    title: "Money Money",
    artist: "Total Dhamaal · Yo Yo Honey Singh",
    youtubeId: "L8GQD4c915U",
    art: "assets/5.webp",
    accent: "#ffd700",
    era: "singles",
    moods: ["party"],
    quotes: [
      { text: "Money money — cash and chaos.", cite: "Money Money" },
      { text: "Total Dhamaal", cite: "Yo Yo Honey Singh" },
      { text: "Count it up.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 47,
    title: "Lonely",
    artist: "Khiladi 786 · Yo Yo Honey Singh",
    youtubeId: "Ffs-tQd5Ihs",
    art: "assets/6.webp",
    accent: "#e6c35c",
    era: "singles",
    moods: ["slow"],
    quotes: [
      { text: "Lonely nights, loud speakers.", cite: "Lonely" },
      { text: "Khiladi 786", cite: "Yo Yo Honey Singh" },
      { text: "Akshay + Honey vibes.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 48,
    title: "Kalaastar",
    artist: "Honey 3.0 · Yo Yo Honey Singh",
    youtubeId: "5oExKMYIE9U",
    art: "assets/7.webp",
    accent: "#d4af37",
    era: "honey3",
    moods: ["party", "punjabi"],
    quotes: [
      { text: "Kalaastar — star mode.", cite: "Kalaastar" },
      { text: "Honey 3.0", cite: "Yo Yo Honey Singh" },
      { text: "Sonakshi + Honey heat.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 49,
    title: "Paris Ka Trip",
    artist: "Millind Gaba X Yo Yo Honey Singh",
    youtubeId: "zM6s3JgF9_0",
    art: "assets/1.webp",
    accent: "#d4af37",
    era: "singles",
    moods: ["party"],
    quotes: [
      { text: "Paris ka trip — take off.", cite: "Paris Ka Trip" },
      { text: "Millind Gaba × Honey", cite: "Yo Yo Honey Singh" },
      { text: "Passport and a playlist.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 50,
    title: "Break Up Party",
    artist: "Yo Yo Honey Singh Feat. Leo",
    youtubeId: "EpJk_dSpjVM",
    art: "assets/2.webp",
    accent: "#f5d76e",
    era: "singles",
    moods: ["party"],
    quotes: [
      { text: "Break up? Party harder.", cite: "Break Up Party" },
      { text: "Feat. Leo", cite: "Yo Yo Honey Singh" },
      { text: "Tears optional. Bass mandatory.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 51,
    title: "Party With The Bhoothnath",
    artist: "Bhoothnath Returns · Yo Yo Honey Singh",
    youtubeId: "W7kdKf_aqX4",
    art: "assets/3.webp",
    accent: "#c9a227",
    era: "singles",
    moods: ["party"],
    quotes: [
      { text: "Party with the Bhoothnath.", cite: "Party With The Bhoothnath" },
      { text: "Bhoothnath Returns", cite: "Yo Yo Honey Singh" },
      { text: "Big B + Honey = haunted club.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 52,
    title: "Laal Pari",
    artist: "Housefull 5 · Yo Yo Honey Singh",
    youtubeId: "KGn-erOG-Bs",
    art: "assets/4.webp",
    accent: "#b8860b",
    era: "singles",
    moods: ["party"],
    quotes: [
      { text: "Laal pari — red alert.", cite: "Laal Pari" },
      { text: "Housefull 5", cite: "Yo Yo Honey Singh" },
      { text: "Comedy mass energy.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 53,
    title: "Haye Mera Dil",
    artist: "Alfaaz Feat. Yo Yo Honey Singh",
    youtubeId: "m4lPhauTvtw",
    art: "assets/5.webp",
    accent: "#ffd700",
    era: "singles",
    moods: ["slow", "party"],
    quotes: [
      { text: "Haye mera dil.", cite: "Haye Mera Dil" },
      { text: "Alfaaz × Honey", cite: "Yo Yo Honey Singh" },
      { text: "Punjabi heartbreak bass.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 54,
    title: "Hai Apna Dil",
    artist: "The Xpose · Yo Yo Honey Singh",
    youtubeId: "adDtRrqJzys",
    art: "assets/6.webp",
    accent: "#e6c35c",
    era: "singles",
    moods: ["slow"],
    quotes: [
      { text: "Hai apna dil…", cite: "Hai Apna Dil" },
      { text: "The Xpose", cite: "Yo Yo Honey Singh" },
      { text: "Himesh × Honey classic.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 55,
    title: "Angreji Beat",
    artist: "Yo Yo Honey Singh · Gippy Grewal",
    youtubeId: "YEf_hnXBbyI",
    art: "assets/7.webp",
    accent: "#d4af37",
    era: "iv",
    moods: ["party", "punjabi"],
    quotes: [
      { text: "Angreji beat — desi heat.", cite: "Angreji Beat" },
      { text: "Gippy Grewal × Honey", cite: "Yo Yo Honey Singh" },
      { text: "The club starter.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 56,
    title: "Jaadugar",
    artist: "Yo Yo Honey Singh · 51 Glorious Days",
    youtubeId: "odJE47wW_J4",
    art: "assets/1.webp",
    accent: "#d4af37",
    era: "singles",
    moods: ["party"],
    quotes: [
      { text: "Jaadugar — magic drop.", cite: "Jaadugar" },
      { text: "51 Glorious Days", cite: "Yo Yo Honey Singh" },
      { text: "Al Saher Al Hindi energy.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 57,
    title: "Raja Rani",
    artist: "Son of Sardaar · Yo Yo Honey Singh",
    youtubeId: "kbxTPZQMLko",
    art: "assets/2.webp",
    accent: "#f5d76e",
    era: "singles",
    moods: ["party", "punjabi"],
    quotes: [
      { text: "Raja rani — royal chaos.", cite: "Raja Rani" },
      { text: "Son of Sardaar", cite: "Yo Yo Honey Singh" },
      { text: "Ajay + Honey mass.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 58,
    title: "Alcoholic",
    artist: "The Shaukeens · Yo Yo Honey Singh",
    youtubeId: "j2OY8I03LeA",
    art: "assets/3.webp",
    accent: "#c9a227",
    era: "singles",
    moods: ["party"],
    quotes: [
      { text: "Alcoholic — toast of the night.", cite: "Alcoholic" },
      { text: "The Shaukeens", cite: "Yo Yo Honey Singh" },
      { text: "Akshay + Honey again.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 59,
    title: "Glassy",
    artist: "Yo Yo Honey Singh · Ashok Mastie",
    youtubeId: "AmrRPNwrGQU",
    art: "assets/4.webp",
    accent: "#b8860b",
    era: "singles",
    moods: ["party", "punjabi"],
    quotes: [
      { text: "Glassy — raise it.", cite: "Glassy" },
      { text: "Ashok Mastie × Honey", cite: "Yo Yo Honey Singh" },
      { text: "Cheers in Punjabi.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 60,
    title: "Raat Jashan Di",
    artist: "Zorawar · Yo Yo Honey Singh",
    youtubeId: "D--rQj49heE",
    art: "assets/5.webp",
    accent: "#ffd700",
    era: "singles",
    moods: ["party", "punjabi"],
    quotes: [
      { text: "Raat jashan di.", cite: "Raat Jashan Di" },
      { text: "Zorawar", cite: "Yo Yo Honey Singh" },
      { text: "Jasmine Sandlas × Honey.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 61,
    title: "Lakk 28 Kudi Da",
    artist: "Diljit Dosanjh · Yo Yo Honey Singh",
    youtubeId: "LVxcksTBKvM",
    art: "assets/6.webp",
    accent: "#e6c35c",
    era: "singles",
    moods: ["party", "punjabi"],
    quotes: [
      { text: "Lakk 28 kudi da.", cite: "Lakk 28 Kudi Da" },
      { text: "Diljit × Honey", cite: "Yo Yo Honey Singh" },
      { text: "Punjabi dance folklore.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 62,
    title: "Lovely",
    artist: "Happy New Year · Yo Yo Honey Singh",
    youtubeId: "HT7g_9eNnYk",
    art: "assets/7.webp",
    accent: "#d4af37",
    era: "singles",
    moods: ["party", "slow"],
    quotes: [
      { text: "Lovely — SRK + Deepika + Honey.", cite: "Lovely" },
      { text: "Happy New Year", cite: "Yo Yo Honey Singh" },
      { text: "Festival mass anthem.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 63,
    title: "Jatt Mehkma",
    artist: "Glory · Yo Yo Honey Singh",
    youtubeId: "vrjndQ4BXMU",
    art: "assets/1.webp",
    accent: "#d4af37",
    era: "glory",
    moods: ["party", "punjabi", "glory"],
    quotes: [
      { text: "Jatt mehkma — full phatte.", cite: "Jatt Mehkma" },
      { text: "Glory", cite: "Yo Yo Honey Singh" },
      { text: "Village flex, stadium bass.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 64,
    title: "Galat Baat Hai",
    artist: "Main Tera Hero · Yo Yo Honey Singh",
    youtubeId: "coQ95u7w_18",
    art: "assets/2.webp",
    accent: "#f5d76e",
    era: "singles",
    moods: ["party"],
    quotes: [
      { text: "Galat baat hai — but it slaps.", cite: "Galat Baat Hai" },
      { text: "Main Tera Hero", cite: "Yo Yo Honey Singh" },
      { text: "Varun + Honey party.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 65,
    title: "Mashooqa",
    artist: "Yo Yo Honey Singh · Charmee Zaveri",
    youtubeId: "-Irm631_TTM",
    art: "assets/3.webp",
    accent: "#c9a227",
    era: "singles",
    moods: ["party"],
    quotes: [
      { text: "Mashooqa — old-school Honey.", cite: "Mashooqa" },
      { text: "Mashooqa", cite: "Yo Yo Honey Singh" },
      { text: "Early legend energy.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 66,
    title: "Millionaire",
    artist: "Glory · Yo Yo Honey Singh",
    youtubeId: "XO8wew38VM8",
    art: "assets/4.webp",
    accent: "#ffd700",
    era: "glory",
    moods: ["party", "glory"],
    quotes: [
      { text: "Millionaire mindset.", cite: "Millionaire" },
      { text: "Glory era opener.", cite: "Yo Yo Honey Singh" },
      { text: "Charts never stood a chance.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 67,
    title: "High On Me",
    artist: "Glory · Yo Yo Honey Singh · Talwiinder",
    youtubeId: "hYqC5bTj1Io",
    art: "assets/5.webp",
    accent: "#e6c35c",
    era: "glory",
    moods: ["party", "glory"],
    quotes: [
      { text: "High on me — stay lifted.", cite: "High On Me" },
      { text: "Honey × Talwiinder.", cite: "Glory" },
      { text: "Smooth flex, heavy bass.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 68,
    title: "Maniac",
    artist: "Glory · Yo Yo Honey Singh · Esha Gupta",
    youtubeId: "W8x6Dwyj0-A",
    art: "assets/6.webp",
    accent: "#d4af37",
    era: "glory",
    moods: ["party", "glory"],
    quotes: [
      { text: "Like a maniac.", cite: "Maniac" },
      { text: "Heat check: passed.", cite: "Yo Yo Honey Singh" },
      { text: "Club lights, no brakes.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 69,
    title: "Sheeshe Wali Chunni",
    artist: "Glory · Yo Yo Honey Singh · Shehnaaz Gill",
    youtubeId: "AWruapvge9A",
    art: "assets/7.webp",
    accent: "#c9a227",
    era: "glory",
    moods: ["party", "punjabi", "glory"],
    quotes: [
      { text: "Sheeshe wali chunni — shine hard.", cite: "Sheeshe Wali Chunni" },
      { text: "Haryanvi heat with Honey.", cite: "Glory" },
      { text: "Rani vibes only.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 70,
    title: "Loca",
    artist: "Yo Yo Honey Singh · Official",
    youtubeId: "QeLoW2ySlbc",
    art: "assets/1.webp",
    accent: "#f5d76e",
    era: "singles",
    moods: ["party"],
    quotes: [
      { text: "I'm going loca.", cite: "Loca" },
      { text: "Party passport stamped.", cite: "Yo Yo Honey Singh" },
      { text: "Señorita mode: ON.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 71,
    title: "Aao Raja",
    artist: "Gabbar Is Back · Neha Kakkar · Yo Yo Honey Singh",
    youtubeId: "66VN2ZIWPnw",
    art: "assets/2.webp",
    accent: "#b8860b",
    era: "singles",
    moods: ["party"],
    quotes: [
      { text: "Aao raja — seedha andar.", cite: "Aao Raja" },
      { text: "Neha + Honey fire.", cite: "Gabbar Is Back" },
      { text: "Item number energy.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 72,
    title: "This Party Getting Hot",
    artist: "Jazzy B · Yo Yo Honey Singh",
    youtubeId: "ZuoIW4aINak",
    art: "assets/3.webp",
    accent: "#ffd700",
    era: "singles",
    moods: ["party"],
    quotes: [
      { text: "This party getting hot.", cite: "This Party Getting Hot" },
      { text: "Jazzy B × Honey classic.", cite: "Yo Yo Honey Singh" },
      { text: "Turn the AC off.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 73,
    title: "Teri Yaadein",
    artist: "Glory · Yo Yo Honey Singh · Grini",
    youtubeId: "9vETi6ld38g",
    art: "assets/4.webp",
    accent: "#e6c35c",
    era: "glory",
    moods: ["slow", "glory"],
    quotes: [
      { text: "Teri yaadein — soft Honey.", cite: "Teri Yaadein" },
      { text: "Glory bonus feels.", cite: "Yo Yo Honey Singh" },
      { text: "Late-night playlist staple.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 74,
    title: "Malamaal",
    artist: "Glory · Yo Yo Honey Singh",
    youtubeId: "-oBqkSp1EbI",
    art: "assets/5.webp",
    accent: "#d4af37",
    era: "glory",
    moods: ["party", "glory"],
    quotes: [
      { text: "Malamaal — rich and loud.", cite: "Malamaal" },
      { text: "Money talk, bass walk.", cite: "Glory" },
      { text: "Flex with a beat.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 75,
    title: "Caliente",
    artist: "Glory · Yo Yo Honey Singh",
    youtubeId: "YqIbpGp-p5w",
    art: "assets/6.webp",
    accent: "#c9a227",
    era: "glory",
    moods: ["party", "glory"],
    quotes: [
      { text: "Caliente — too hot to handle.", cite: "Caliente" },
      { text: "International Honey heat.", cite: "Glory" },
      { text: "Dance floor temperature rising.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 76,
    title: "Chhori",
    artist: "Glory · Yo Yo Honey Singh · Paradox",
    youtubeId: "CrcSNpnf3h0",
    art: "assets/7.webp",
    accent: "#f5d76e",
    era: "glory",
    moods: ["party", "glory"],
    quotes: [
      { text: "Chhori — attitude unlocked.", cite: "Chhori" },
      { text: "Honey × Paradox.", cite: "Glory" },
      { text: "Short track, big hit.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 77,
    title: "Beeba",
    artist: "Glory · Yo Yo Honey Singh · Laïoung",
    youtubeId: "ZugEfmN5K3A",
    art: "assets/1.webp",
    accent: "#b8860b",
    era: "glory",
    moods: ["party", "glory"],
    quotes: [
      { text: "Beeba — global groove.", cite: "Beeba" },
      { text: "Borders don't stop the bass.", cite: "Glory" },
      { text: "World tour in one track.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 78,
    title: "Hide It",
    artist: "Glory · Yo Yo Honey Singh",
    youtubeId: "6kuyhj4ayjU",
    art: "assets/2.webp",
    accent: "#ffd700",
    era: "glory",
    moods: ["party", "glory"],
    quotes: [
      { text: "Can't hide it.", cite: "Hide It" },
      { text: "Glory deep cut.", cite: "Yo Yo Honey Singh" },
      { text: "Secret's out — press play.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 79,
    title: "Majnoonh",
    artist: "Glory · Yo Yo Honey Singh · Jamila El Badaoui",
    youtubeId: "rlHHu42pquE",
    art: "assets/3.webp",
    accent: "#e6c35c",
    era: "glory",
    moods: ["party", "glory"],
    quotes: [
      { text: "Majnoonh — mad for the beat.", cite: "Majnoonh" },
      { text: "Arabic-Punjabi crossover.", cite: "Glory" },
      { text: "Love gone loud.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 80,
    title: "Rap God",
    artist: "Glory · Yo Yo Honey Singh",
    youtubeId: "6Qydcwr8X34",
    art: "assets/4.webp",
    accent: "#d4af37",
    era: "glory",
    moods: ["party", "glory"],
    quotes: [
      { text: "Rap god energy.", cite: "Rap God" },
      { text: "Bars over everything.", cite: "Yo Yo Honey Singh" },
      { text: "Mic check: legendary.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 81,
    title: "Shamaan De Vele",
    artist: "Glory · Yo Yo Honey Singh · Leo Grewal",
    youtubeId: "bl0i0NskOFc",
    art: "assets/5.webp",
    accent: "#c9a227",
    era: "glory",
    moods: ["party", "punjabi", "glory"],
    quotes: [
      { text: "Shamaan de vele — evening mode.", cite: "Shamaan De Vele" },
      { text: "Honey × Leo Grewal.", cite: "Glory" },
      { text: "Sunset to sunrise.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 82,
    title: "Rounds N Ring",
    artist: "Glory · Yo Yo Honey Singh · Navaan Sandhu",
    youtubeId: "RkxbApdS9Pg",
    art: "assets/6.webp",
    accent: "#f5d76e",
    era: "glory",
    moods: ["party", "punjabi", "glory"],
    quotes: [
      { text: "Rounds n ring — keep spinning.", cite: "Rounds N Ring" },
      { text: "Collab heat.", cite: "Glory" },
      { text: "Ring the bass up.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 83,
    title: "Lapata",
    artist: "Glory · Yo Yo Honey Singh · Pho",
    youtubeId: "rKa5EcIAinM",
    art: "assets/7.webp",
    accent: "#b8860b",
    era: "glory",
    moods: ["party", "glory"],
    quotes: [
      { text: "Lapata — lost in the night.", cite: "Lapata" },
      { text: "Moody Honey vibes.", cite: "Glory" },
      { text: "Find yourself on the floor.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 84,
    title: "Sawaal Puchdi",
    artist: "51 Glorious Days · Yo Yo Honey Singh · Bohemia",
    youtubeId: "472GGh5D_h8",
    art: "assets/1.webp",
    accent: "#ffd700",
    era: "singles",
    moods: ["party", "punjabi"],
    quotes: [
      { text: "Sawaal puchdi — ask the kings.", cite: "Sawaal Puchdi" },
      { text: "Honey × Bohemia.", cite: "51 Glorious Days" },
      { text: "Desi hip-hop summit.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 85,
    title: "Goliyan",
    artist: "International Villager · Diljit Dosanjh · Yo Yo Honey Singh",
    youtubeId: "k3PA-39uXHY",
    art: "assets/2.webp",
    accent: "#e6c35c",
    era: "iv",
    moods: ["party", "punjabi"],
    quotes: [
      { text: "Goliyan — loaded and reloaded.", cite: "Goliyan" },
      { text: "Diljit × Honey classic.", cite: "International Villager" },
      { text: "Punjabi firepower.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 86,
    title: "Mast Kalander",
    artist: "Mika Singh · Yo Yo Honey Singh",
    youtubeId: "jKHj2n6yb-0",
    art: "assets/3.webp",
    accent: "#d4af37",
    era: "singles",
    moods: ["party", "punjabi"],
    quotes: [
      { text: "Mast kalander — wild and free.", cite: "Mast Kalander" },
      { text: "Mika × Honey chaos.", cite: "Yo Yo Honey Singh" },
      { text: "Festival floor filler.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 87,
    title: "Achko Machko",
    artist: "Yo Yo Honey Singh · Official",
    youtubeId: "sI502AHWyn8",
    art: "assets/4.webp",
    accent: "#c9a227",
    era: "singles",
    moods: ["party"],
    quotes: [
      { text: "Achko machko — nonsense that slaps.", cite: "Achko Machko" },
      { text: "Pure Honey mischief.", cite: "Yo Yo Honey Singh" },
      { text: "Catchy on purpose.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 88,
    title: "Vigdiyan Heeran",
    artist: "Honey 3.0 · Yo Yo Honey Singh · Urvashi Rautela",
    youtubeId: "feigIqugUsA",
    art: "assets/5.webp",
    accent: "#ffd700",
    era: "honey3",
    moods: ["party", "punjabi"],
    quotes: [
      { text: "Vigdiyan heeran — comeback heat.", cite: "Vigdiyan Heeran" },
      { text: "Honey 3.0 era begins.", cite: "Yo Yo Honey Singh" },
      { text: "Urvashi + Honey fire.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 89,
    title: "Naagan",
    artist: "Honey 3.0 · Yo Yo Honey Singh",
    youtubeId: "nt008uBfze4",
    art: "assets/6.webp",
    accent: "#e6c35c",
    era: "honey3",
    moods: ["party", "punjabi"],
    quotes: [
      { text: "Naagan — venom in the bass.", cite: "Naagan" },
      { text: "Honey 3.0 dark flex.", cite: "Yo Yo Honey Singh" },
      { text: "Don't get bitten.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 90,
    title: "Savage",
    artist: "Honey 3.0 · Yo Yo Honey Singh · Nushrratt Bharuccha",
    youtubeId: "-UrwxWot5Sk",
    art: "assets/7.webp",
    accent: "#d4af37",
    era: "honey3",
    moods: ["party"],
    quotes: [
      { text: "Savage mode: permanent.", cite: "Savage" },
      { text: "Honey 3.0 attitude.", cite: "Yo Yo Honey Singh" },
      { text: "No soft launches.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 91,
    title: "Habibti",
    artist: "Honey 3.0 · Yo Yo Honey Singh",
    youtubeId: "uek9IYnQrzs",
    art: "assets/1.webp",
    accent: "#c9a227",
    era: "honey3",
    moods: ["party"],
    quotes: [
      { text: "Habibti — my love, my beat.", cite: "Habibti" },
      { text: "Arabic honey drip.", cite: "Honey 3.0" },
      { text: "Global groove.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 92,
    title: "Dheeth",
    artist: "Honey 3.0 · Yo Yo Honey Singh",
    youtubeId: "EwWMV9RGfcQ",
    art: "assets/2.webp",
    accent: "#f5d76e",
    era: "honey3",
    moods: ["party"],
    quotes: [
      { text: "Dheeth — stubborn and loud.", cite: "Dheeth" },
      { text: "Munde saare dheeth.", cite: "Yo Yo Honey Singh" },
      { text: "No apologies.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 93,
    title: "Tujh Pe Pyaar",
    artist: "Honey 3.0 · Yo Yo Honey Singh",
    youtubeId: "SnXjGLFGCQU",
    art: "assets/3.webp",
    accent: "#b8860b",
    era: "honey3",
    moods: ["slow"],
    quotes: [
      { text: "Tujh pe pyaar — soft Honey.", cite: "Tujh Pe Pyaar" },
      { text: "Romance with a drop.", cite: "Honey 3.0" },
      { text: "Heart-on-sleeve radio.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 94,
    title: "Soul",
    artist: "Honey 3.0 · Yo Yo Honey Singh · Nia Sharma",
    youtubeId: "eYQiibZoxwk",
    art: "assets/4.webp",
    accent: "#ffd700",
    era: "honey3",
    moods: ["slow"],
    quotes: [
      { text: "Soul — feel it in the chest.", cite: "Soul" },
      { text: "Honey × Nia Sharma.", cite: "Honey 3.0" },
      { text: "Deep cut energy.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 95,
    title: "Lets Get It Party",
    artist: "Honey 3.0 · Yo Yo Honey Singh · Leo Grewal",
    youtubeId: "kjcEL6RzT8s",
    art: "assets/5.webp",
    accent: "#e6c35c",
    era: "honey3",
    moods: ["party"],
    quotes: [
      { text: "Lets get it party.", cite: "Lets Get It Party" },
      { text: "Honey × Leo Grewal.", cite: "Honey 3.0" },
      { text: "Instruction manual: dance.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 96,
    title: "Chal Mere Ghar",
    artist: "Desi Kalakaar · Yo Yo Honey Singh",
    youtubeId: "a_Eq1P1UO4I",
    art: "assets/6.webp",
    accent: "#d4af37",
    era: "dk",
    moods: ["party"],
    quotes: [
      { text: "Chal mere ghar.", cite: "Chal Mere Ghar" },
      { text: "Desi Kalakaar deep cut.", cite: "Yo Yo Honey Singh" },
      { text: "Invite-only vibes.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 97,
    title: "Daftar Ki Girl",
    artist: "Desi Kalakaar · Yo Yo Honey Singh",
    youtubeId: "AFzUm1dK8qY",
    art: "assets/7.webp",
    accent: "#c9a227",
    era: "dk",
    moods: ["party"],
    quotes: [
      { text: "Daftar ki girl — office hours over.", cite: "Daftar Ki Girl" },
      { text: "Desi Kalakaar era.", cite: "Yo Yo Honey Singh" },
      { text: "9 to 5? Try bass.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 98,
    title: "Tanning",
    artist: "Desi Kalakaar · Yo Yo Honey Singh",
    youtubeId: "uOEPLYpp9ZY",
    art: "assets/1.webp",
    accent: "#f5d76e",
    era: "dk",
    moods: ["party"],
    quotes: [
      { text: "Tanning — glow up soundtrack.", cite: "Tanning" },
      { text: "Desi Kalakaar closer vibes.", cite: "Yo Yo Honey Singh" },
      { text: "Sun, gold, attitude.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 99,
    title: "Head Banger",
    artist: "International Villager · Yo Yo Honey Singh · Escape",
    youtubeId: "2hIsENvGAHI",
    art: "assets/2.webp",
    accent: "#b8860b",
    era: "iv",
    moods: ["party"],
    quotes: [
      { text: "Head banger — neck workout.", cite: "Head Banger" },
      { text: "International Villager heat.", cite: "Yo Yo Honey Singh" },
      { text: "Rock the desi way.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 100,
    title: "Yadaan",
    artist: "International Villager · Yo Yo Honey Singh · Sardool Sikander",
    youtubeId: "s4madTXhfns",
    art: "assets/3.webp",
    accent: "#ffd700",
    era: "iv",
    moods: ["slow", "punjabi"],
    quotes: [
      { text: "Yadaan — memories on loop.", cite: "Yadaan" },
      { text: "Honey × Sardool classic.", cite: "International Villager" },
      { text: "Nostalgia with bass.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 101,
    title: "Mujh Ko Jaane Do",
    artist: "International Villager · Yo Yo Honey Singh · Raj Brar",
    youtubeId: "PtQxO0GUug0",
    art: "assets/4.webp",
    accent: "#e6c35c",
    era: "iv",
    moods: ["party", "punjabi"],
    quotes: [
      { text: "Mujh ko jaane do.", cite: "Mujh Ko Jaane Do" },
      { text: "Villager deep cut.", cite: "Yo Yo Honey Singh" },
      { text: "Let the night leave.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 102,
    title: "Sambhle",
    artist: "International Villager · Yo Yo Honey Singh · Manak Ali",
    youtubeId: "IxjkDI8N1-8",
    art: "assets/5.webp",
    accent: "#d4af37",
    era: "iv",
    moods: ["party", "punjabi"],
    quotes: [
      { text: "Sambhle — hold on tight.", cite: "Sambhle" },
      { text: "International Villager gem.", cite: "Yo Yo Honey Singh" },
      { text: "Old-school Honey.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 103,
    title: "Yaad",
    artist: "International Villager · Yo Yo Honey Singh · Romey Gill",
    youtubeId: "Hcq3dvtI-Tw",
    art: "assets/6.webp",
    accent: "#c9a227",
    era: "iv",
    moods: ["slow", "punjabi"],
    quotes: [
      { text: "Yaad — missing you loud.", cite: "Yaad" },
      { text: "Romey Gill × Honey.", cite: "International Villager" },
      { text: "Punjabi heartbreak anthem.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 104,
    title: "Aashke",
    artist: "International Villager · Yo Yo Honey Singh",
    youtubeId: "fsDZaamL9ew",
    art: "assets/7.webp",
    accent: "#f5d76e",
    era: "iv",
    moods: ["party", "punjabi"],
    quotes: [
      { text: "Aashke — celebration mode.", cite: "Aashke" },
      { text: "Villager party cut.", cite: "Yo Yo Honey Singh" },
      { text: "Raise a toast.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 105,
    title: "Body Roll",
    artist: "Nora Fatehi · Yo Yo Honey Singh",
    youtubeId: "hOrvqKLbZY4",
    art: "assets/1.webp",
    accent: "#b8860b",
    era: "singles",
    moods: ["party"],
    quotes: [
      { text: "Body roll — move like Nora.", cite: "Body Roll" },
      { text: "Nora × Honey heat.", cite: "Yo Yo Honey Singh" },
      { text: "Dance challenge unlocked.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 106,
    title: "F Them",
    artist: "Glory · Yo Yo Honey Singh · Leo Grewal",
    youtubeId: "qk8Bm_K0CbI",
    art: "assets/2.webp",
    accent: "#ffd700",
    era: "glory",
    moods: ["party", "glory"],
    quotes: [
      { text: "F them — zero care energy.", cite: "F Them" },
      { text: "Glory attitude track.", cite: "Yo Yo Honey Singh" },
      { text: "Haters optional.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 107,
    title: "Aadat",
    artist: "51 Glorious Days · Yo Yo Honey Singh · AP Dhillon",
    youtubeId: "lcw4TDMBjZA",
    art: "assets/3.webp",
    accent: "#e6c35c",
    era: "singles",
    moods: ["slow"],
    quotes: [
      { text: "Aadat — hard to quit.", cite: "Aadat" },
      { text: "Honey × AP Dhillon.", cite: "51 Glorious Days" },
      { text: "Habit-forming hit.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 108,
    title: "Mafia",
    artist: "51 Glorious Days · Yo Yo Honey Singh · Nargis Fakhri",
    youtubeId: "Yd8EDpIB1To",
    art: "assets/4.webp",
    accent: "#d4af37",
    era: "singles",
    moods: ["party"],
    quotes: [
      { text: "Mafia — boss energy.", cite: "Mafia" },
      { text: "51 Glorious Days heat.", cite: "Yo Yo Honey Singh" },
      { text: "Don of the playlist.", cite: "YOYO Radio" },
    ],
  },
  {
    id: 109,
    title: "Saiyaan Ji",
    artist: "Yo Yo Honey Singh · Neha Kakkar",
    youtubeId: "VEkj2sanAeU",
    art: "assets/5.webp",
    accent: "#c9a227",
    era: "singles",
    moods: ["slow", "party"],
    quotes: [
      { text: "Saiyaan ji — call him loud.", cite: "Saiyaan Ji" },
      { text: "Honey × Neha again.", cite: "Yo Yo Honey Singh" },
      { text: "Romance with a party drop.", cite: "YOYO Radio" },
    ],
  }
];

const playerShell = document.getElementById("player-shell");
const trackTitle = document.getElementById("track-title");
const trackArtist = document.getElementById("track-artist");
const trackDisc = document.getElementById("track-disc");
const discImg = document.getElementById("disc-img");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const shuffleBtn = document.getElementById("shuffle-btn");
const repeatBtn = document.getElementById("repeat-btn");
const repeatBadge = document.getElementById("repeat-badge");
const sleepBtn = document.getElementById("sleep-btn");
const sleepBadge = document.getElementById("sleep-badge");
const muteBtn = document.getElementById("mute");
const volumeEl = document.getElementById("volume");
const iconPlay = document.getElementById("icon-play");
const iconPause = document.getElementById("icon-pause");
const iconVol = document.getElementById("icon-vol");
const iconMute = document.getElementById("icon-mute");
const seek = document.getElementById("seek");
const timeCurrent = document.getElementById("time-current");
const timeTotal = document.getElementById("time-total");
const queueEl = document.getElementById("queue");
const queueList = document.getElementById("queue-list");
const queueToggle = document.getElementById("queue-toggle");
const queueCount = document.getElementById("queue-count");
const queueEmpty = document.getElementById("queue-empty");
const queueSearch = document.getElementById("queue-search");
const favBtn = document.getElementById("fav-btn");
const shareBtn = document.getElementById("share-btn");
const helpBtn = document.getElementById("help-btn");
const toastEl = document.getElementById("toast");
const keysheetEl = document.getElementById("keysheet");
const keysheetClose = document.getElementById("keysheet-close");
const tabAll = document.getElementById("tab-all");
const tabLiked = document.getElementById("tab-liked");
const clockH = document.getElementById("clock-h");
const clockM = document.getElementById("clock-m");
const clockAmPm = document.getElementById("clock-ampm");
const statOnline = document.getElementById("stat-online");
const statListening = document.getElementById("stat-listening");
const liveStatsEl = document.getElementById("live-stats");
const heroKicker = document.getElementById("dock-kicker");
const bgA = document.getElementById("bg-a");
const bgB = document.getElementById("bg-b");
const quoteEl = document.getElementById("quote");
const quoteText = document.getElementById("quote-text");
const storyEl = document.querySelector(".story");
const storyLine = document.getElementById("story-line");
const dailyDropBtn = document.getElementById("daily-drop");
const dailyDropTitle = document.getElementById("daily-drop-title");
const moreLikeBtn = document.getElementById("more-like-this");
const likedRadioBtn = document.getElementById("liked-radio-btn");
const filtersToggle = document.getElementById("filters-toggle");
const filtersCountEl = document.getElementById("filters-count");
const discoverEl = document.getElementById("discover");
const moodButtons = [...document.querySelectorAll(".discover__mood")];
const eraButtons = [...document.querySelectorAll(".discover__era")];

const story1947 = [
  "The original. The legend. The king of the party anthem.",
  "From International Villager to worldwide clubs — the bass never left.",
  "Blue Eyes, Brown Rang, Love Dose — a generation grew up on these drops.",
  "Desi swagger. Millionaire mindset. Pure Honey Singh energy.",
  "Every night needs a DJ. Tonight, it’s YO YO.",
  "Music. Style. Attitude — press play and own the floor.",
];

let index = 0;
let ytPlayer = null;
let ready = false;
let seeking = false;
let progressTimer = null;
let quoteTimer = null;
let quoteIndex = 0;
let storyTimer = null;
let storyIndex = 0;
let queueOpen = false;
let useBgA = true;
let currentArt = "";
let isListening = false;
let presenceTimer = null;
let visitorId = sessionStorage.getItem("yoyo-visitor-id") || "";
let volume = Math.min(100, Math.max(0, Number(localStorage.getItem("yoyo-volume") ?? 80)));
let muted = localStorage.getItem("yoyo-muted") === "1";
let volumeBeforeMute = volume || 80;
let queueFilter = "all";
let queueQuery = "";
let moodFilter = null;
let eraFilter = null;
let likedRadio = localStorage.getItem("yoyo-liked-radio") === "1";
let toastTimer = null;
let droppingTrack = false;
let shuffleOn = localStorage.getItem("yoyo-shuffle") === "1";
let repeatMode = ["off", "all", "one"].includes(localStorage.getItem("yoyo-repeat"))
  ? localStorage.getItem("yoyo-repeat")
  : "off";
let shuffleBag = [];
let resumeSeekSec = 0;
let lastResumeSave = 0;
let lastNowPlayingToastId = null;
let sleepMinutes = 0;
let sleepEndsAt = 0;
let sleepTimerId = null;
let sleepTickId = null;
let presenceOk = false;

const ERA_LABELS = {
  glory: "Glory",
  honey3: "Honey 3.0",
  iv: "Villager",
  dk: "Desi Kalakaar",
  singles: "Singles",
};

const MOOD_LABELS = {
  party: "Party",
  slow: "Slow",
  punjabi: "Punjabi",
  glory: "Glory",
};

function trackMoods(track) {
  if (!track) return [];
  if (Array.isArray(track.moods) && track.moods.length) return track.moods;
  return ["party"];
}

function trackEra(track) {
  if (!track) return "singles";
  return track.era || "singles";
}

function trackTags(track) {
  const tags = new Set(trackMoods(track));
  const era = trackEra(track);
  if (era && era !== "singles") tags.add(era);
  return tags;
}

function trackHasMood(track, mood) {
  return mood ? trackMoods(track).includes(mood) : true;
}

function trackHasEra(track, era) {
  return era ? trackEra(track) === era : true;
}

function trackMatchesFilters(track) {
  if (!trackHasMood(track, moodFilter) || !trackHasEra(track, eraFilter)) return false;
  if (likedRadio && !isFavorite(track.id)) return false;
  return true;
}

function activePool() {
  return tracks
    .map((t, i) => ({ t, i }))
    .filter(({ t }) => trackMatchesFilters(t))
    .map(({ i }) => i);
}

function filterParts() {
  const parts = [];
  if (likedRadio) parts.push("Liked");
  if (moodFilter) parts.push(MOOD_LABELS[moodFilter] || moodFilter);
  if (eraFilter) parts.push(ERA_LABELS[eraFilter] || eraFilter);
  return parts;
}

function updateFilterChrome() {
  const count = (moodFilter ? 1 : 0) + (eraFilter ? 1 : 0);
  if (filtersCountEl) {
    filtersCountEl.hidden = count === 0;
    filtersCountEl.textContent = String(count);
  }
  filtersToggle?.classList.toggle("is-on", count > 0 || discoverEl?.classList.contains("is-filters-open"));
  if (filtersToggle) {
    const open = Boolean(discoverEl?.classList.contains("is-filters-open"));
    filtersToggle.setAttribute("aria-expanded", String(open));
  }
}

function setFiltersOpen(open) {
  discoverEl?.classList.toggle("is-filters-open", Boolean(open));
  updateFilterChrome();
}

function toggleFiltersPanel() {
  setFiltersOpen(!discoverEl?.classList.contains("is-filters-open"));
}

function dailyDropIndex() {
  if (!tracks.length) return 0;
  const day = Math.floor(Date.now() / 86400000);
  let h = (day * 2654435761) >>> 0;
  h = Math.imul(h ^ (h >>> 16), 2246822519);
  h = Math.imul(h ^ (h >>> 13), 3266489917);
  h ^= h >>> 16;
  return Math.abs(h) % tracks.length;
}

function updateDailyDropUI() {
  const track = tracks[dailyDropIndex()];
  if (dailyDropTitle) {
    dailyDropTitle.textContent = track ? track.title : "YOYO Radio";
  }
}

function updateMoodUI() {
  moodButtons.forEach((btn) => {
    const on = btn.dataset.mood === moodFilter;
    btn.setAttribute("aria-pressed", String(on));
  });
}

function updateEraUI() {
  eraButtons.forEach((btn) => {
    const on = btn.dataset.era === eraFilter;
    btn.setAttribute("aria-pressed", String(on));
  });
}

function filterToastMessage() {
  const parts = filterParts();
  const pool = activePool();
  if (!parts.length) return "Showing all tracks";
  return `${parts.join(" · ")} · ${pool.length} tracks`;
}

function applyDiscoverFilters({ play = false } = {}) {
  updateMoodUI();
  updateEraUI();
  updateLikedRadioUI();
  updateFilterChrome();
  if (shuffleOn) rebuildShuffleBag();
  buildQueue();
  updatePlaylistCountUI();
  showToast(filterToastMessage());

  if (play && (moodFilter || eraFilter || likedRadio)) {
    const pool = activePool();
    if (pool.length) {
      const pick = pool[Math.floor(Math.random() * pool.length)];
      loadTrack(pick, true);
      setQueueOpen(true);
    }
  }
}

function setMoodFilter(mood, { play = false } = {}) {
  moodFilter = moodFilter === mood ? null : mood;
  applyDiscoverFilters({ play });
}

function setEraFilter(era, { play = false } = {}) {
  eraFilter = eraFilter === era ? null : era;
  applyDiscoverFilters({ play });
}

function updateLikedRadioUI() {
  if (!likedRadioBtn) return;
  likedRadioBtn.classList.toggle("is-on", likedRadio);
  likedRadioBtn.setAttribute("aria-pressed", String(likedRadio));
}

function setLikedRadio(on, { play = false, quiet = false } = {}) {
  const next = Boolean(on);
  if (next && !favorites.size) {
    likedRadio = false;
    try {
      localStorage.setItem("yoyo-liked-radio", "0");
    } catch {
      /* ignore */
    }
    updateLikedRadioUI();
    if (!quiet) showToast("Like a song first ♥");
    return;
  }

  likedRadio = next;
  try {
    localStorage.setItem("yoyo-liked-radio", likedRadio ? "1" : "0");
  } catch {
    /* ignore */
  }
  updateLikedRadioUI();
  if (shuffleOn) rebuildShuffleBag();
  buildQueue();
  updatePlaylistCountUI();
  updateFilterChrome();

  const pool = activePool();
  if (likedRadio && play && pool.length && !pool.includes(index)) {
    const pick = pool[Math.floor(Math.random() * pool.length)];
    loadTrack(pick, true);
  }

  if (!quiet) {
    showToast(
      likedRadio ? `Liked radio · ${pool.length} tracks` : "Playing all tracks"
    );
  }
}

function toggleLikedRadio() {
  setLikedRadio(!likedRadio, { play: true });
}

function playDailyDrop() {
  const i = dailyDropIndex();
  const track = tracks[i];
  moodFilter = null;
  eraFilter = null;
  updateMoodUI();
  updateEraUI();
  updateFilterChrome();
  buildQueue();
  updatePlaylistCountUI();
  loadTrack(i, true);
  showToast(track ? `Today’s drop · ${track.title}` : "Today’s drop");
}

function moreLikeThis() {
  const cur = tracks[index];
  if (!cur) return;
  const moods = new Set(trackMoods(cur));
  const era = trackEra(cur);
  const candidates = tracks
    .map((t, i) => ({ t, i }))
    .filter(({ t, i }) => {
      if (i === index) return false;
      const sharedMood = trackMoods(t).some((m) => moods.has(m));
      const sameEra = era !== "singles" && trackEra(t) === era;
      return sharedMood || sameEra;
    });

  if (!candidates.length) {
    showToast("No similar tracks — playing next");
    playNext();
    return;
  }

  const pick = candidates[Math.floor(Math.random() * candidates.length)];
  loadTrack(pick.i, true);
  showToast(`More like “${cur.title}”`);
}

function loadFavorites() {
  try {
    const raw = JSON.parse(localStorage.getItem("yoyo-favorites") || "[]");
    return new Set(Array.isArray(raw) ? raw.map(String) : []);
  } catch {
    return new Set();
  }
}

let favorites = loadFavorites();

const BLOCKED_KEY = "yoyo-blocked-ids";

function loadBlockedIds() {
  try {
    const raw = JSON.parse(sessionStorage.getItem(BLOCKED_KEY) || "[]");
    return new Set(Array.isArray(raw) ? raw.map(String) : []);
  } catch {
    return new Set();
  }
}

let blockedIds = loadBlockedIds();

function saveBlockedIds() {
  try {
    sessionStorage.setItem(BLOCKED_KEY, JSON.stringify([...blockedIds]));
  } catch {
    /* private mode */
  }
}

function purgeBlockedTracks() {
  const before = tracks.length;
  for (let i = tracks.length - 1; i >= 0; i--) {
    if (blockedIds.has(String(tracks[i].youtubeId))) {
      tracks.splice(i, 1);
    }
  }
  return before - tracks.length;
}

function updatePlaylistCountUI() {
  const likedCount = favorites.size;
  const pool = activePool();
  const filterLabel = filterParts().join(" · ") || null;

  if (queueCount && !queueQuery.trim() && queueFilter !== "liked") {
    if (filterLabel) {
      queueCount.textContent = likedCount
        ? `${filterLabel} · ${pool.length} · ${likedCount} liked`
        : `${filterLabel} · ${pool.length} tracks`;
    } else {
      queueCount.textContent = likedCount
        ? `${tracks.length} tracks · ${likedCount} liked`
        : `${tracks.length} tracks`;
    }
  }
  if (heroKicker) {
    heroKicker.textContent = filterLabel
      ? `${filterLabel} · ${pool.length} tracks`
      : `${tracks.length} tracks · non-stop`;
  }
}

function setTransportReady(isReady) {
  ready = Boolean(isReady);
  [playBtn, prevBtn, nextBtn].forEach((btn) => {
    if (!btn) return;
    btn.disabled = !ready;
  });
  playBtn?.classList.toggle("is-loading", !ready);
  playBtn?.setAttribute("aria-busy", String(!ready));
  if (!ready) {
    playBtn?.setAttribute("aria-label", "Loading player…");
    iconPlay?.classList.remove("is-hidden");
    iconPause?.classList.add("is-hidden");
  } else if (!playerShell.classList.contains("is-playing")) {
    playBtn?.setAttribute("aria-label", "Play");
  }
}

function dropCurrentTrack({ autoplay = true, reason = "Track unavailable — skipping" } = {}) {
  if (droppingTrack) return;
  if (tracks.length <= 1) {
    setPlayingUI(false);
    showToast(reason);
    return;
  }

  droppingTrack = true;
  const gone = tracks[index];
  if (gone?.youtubeId) {
    blockedIds.add(String(gone.youtubeId));
    saveBlockedIds();
  }
  tracks.splice(index, 1);
  if (index >= tracks.length) index = 0;
  if (shuffleOn) rebuildShuffleBag();

  updatePlaylistCountUI();
  buildQueue();
  showToast(reason);
  loadTrack(index, autoplay);
  window.setTimeout(() => {
    droppingTrack = false;
  }, 250);
}

function saveFavorites() {
  try {
    localStorage.setItem("yoyo-favorites", JSON.stringify([...favorites]));
  } catch {
    /* private mode / blocked storage */
  }
}

function isFavorite(trackId) {
  return favorites.has(String(trackId));
}

function showToast(message) {
  if (!toastEl) return;
  toastEl.hidden = false;
  toastEl.textContent = message;
  toastEl.style.animation = "none";
  void toastEl.offsetWidth;
  toastEl.style.animation = "";
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toastEl.hidden = true;
  }, 2200);
}

function updateFavUI() {
  const track = tracks[index];
  const on = Boolean(track && isFavorite(track.id));
  if (favBtn) {
    favBtn.classList.toggle("is-on", on);
    favBtn.setAttribute("aria-pressed", String(on));
    favBtn.setAttribute("aria-label", on ? "Unlike song" : "Like song");
  }
  queueList?.querySelectorAll(".queue__fav").forEach((el) => {
    const id = el.getAttribute("data-track-id");
    const liked = id != null && isFavorite(id);
    el.classList.toggle("is-on", liked);
    el.setAttribute("aria-label", liked ? "Unlike song" : "Like song");
  });
}

function toggleFavorite(trackId, { quiet = false } = {}) {
  const id = String(trackId ?? "");
  if (!id || id === "undefined" || id === "null") return;
  const track = tracks.find((t) => String(t.id) === id);
  if (!track) return;

  const liked = favorites.has(id);
  if (liked) favorites.delete(id);
  else favorites.add(id);

  saveFavorites();
  updateFavUI();

  if (likedRadio && !favorites.size) {
    setLikedRadio(false, { quiet: true });
    if (!quiet) showToast("Liked radio off — no likes left");
  } else {
    if (likedRadio && shuffleOn) rebuildShuffleBag();
    if (queueFilter === "liked" || likedRadio) buildQueue();
    else if (queueCount) {
      const likedCount = favorites.size;
      queueCount.textContent = likedCount
        ? `${tracks.length} tracks · ${likedCount} liked`
        : `${tracks.length} tracks`;
    }
    updatePlaylistCountUI();
    if (likedRadio && liked && String(tracks[index]?.id) === id) {
      const pool = activePool();
      if (pool.length) loadTrack(pool[0], true);
    }
    if (!quiet) showToast(liked ? "Removed from liked" : "Added to liked ♥");
  }
}

async function shareApp() {
  const track = tracks[index];
  const url = trackShareUrl(track);
  const title = track ? `${track.title} · YOYO Radio` : "Yo Yo Honey Singh";
  const text = track
    ? `Play “${track.title}” on YOYO Radio — Yo Yo Honey Singh party anthems, free, no login.`
    : "Play Yo Yo Honey Singh hits on YOYO Radio — party anthems, no login. Free forever.";
  try {
    if (navigator.share) {
      await navigator.share({ title, text, url });
      return;
    }
  } catch (err) {
    if (err && err.name === "AbortError") return;
  }
  try {
    await navigator.clipboard.writeText(`${text}\n${url}`);
    showToast(track ? "Song link copied" : "Link copied — share with friends");
  } catch {
    showToast(url);
  }
}

function trackShareUrl(track) {
  const u = new URL(window.location.href);
  u.hash = "";
  if (track?.id != null) u.searchParams.set("t", String(track.id));
  else u.searchParams.delete("t");
  return u.toString();
}

function syncUrlToTrack() {
  const track = tracks[index];
  if (!track || !window.history?.replaceState) return;
  const u = new URL(window.location.href);
  u.searchParams.set("t", String(track.id));
  const next = `${u.pathname}${u.search}${u.hash}`;
  if (`${window.location.pathname}${window.location.search}${window.location.hash}` !== next) {
    history.replaceState(null, "", next);
  }
}

function saveResume(force = false) {
  const track = tracks[index];
  if (!track) return;
  const now = Date.now();
  if (!force && now - lastResumeSave < 2000) return;
  lastResumeSave = now;
  let time = 0;
  try {
    time = ytPlayer?.getCurrentTime?.() || 0;
  } catch {
    time = 0;
  }
  try {
    localStorage.setItem("yoyo-resume", JSON.stringify({ id: track.id, time }));
  } catch {
    /* private mode */
  }
}

function applyDeepLinkOrResume() {
  resumeSeekSec = 0;
  const params = new URLSearchParams(window.location.search);
  const linkId = params.get("t");
  if (linkId != null && linkId !== "") {
    const i = tracks.findIndex((tr) => String(tr.id) === String(linkId));
    if (i >= 0) {
      index = i;
      return;
    }
  }
  try {
    const raw = JSON.parse(localStorage.getItem("yoyo-resume") || "null");
    if (raw && raw.id != null) {
      const i = tracks.findIndex((tr) => String(tr.id) === String(raw.id));
      if (i >= 0) {
        index = i;
        const t = Number(raw.time) || 0;
        if (t > 3) resumeSeekSec = t;
      }
    }
  } catch {
    /* ignore */
  }
}

function rebuildShuffleBag() {
  shuffleBag = activePool().slice();
  for (let i = shuffleBag.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffleBag[i], shuffleBag[j]] = [shuffleBag[j], shuffleBag[i]];
  }
  if (shuffleBag.length > 1 && shuffleBag[0] === index) {
    const swapWith = 1 + Math.floor(Math.random() * (shuffleBag.length - 1));
    [shuffleBag[0], shuffleBag[swapWith]] = [shuffleBag[swapWith], shuffleBag[0]];
  }
}

function nextIndex() {
  const pool = activePool();
  if (!pool.length) return index;
  if (!shuffleOn) {
    const pos = pool.indexOf(index);
    if (pos < 0) return pool[0];
    return pool[(pos + 1) % pool.length];
  }
  if (!shuffleBag.length || shuffleBag.length !== pool.length) rebuildShuffleBag();
  let pos = shuffleBag.indexOf(index);
  if (pos < 0) {
    rebuildShuffleBag();
    pos = shuffleBag.indexOf(index);
  }
  if (pos < 0) return shuffleBag[0] ?? pool[0];
  return shuffleBag[(pos + 1) % shuffleBag.length];
}

function prevIndex() {
  const pool = activePool();
  if (!pool.length) return index;
  if (!shuffleOn) {
    const pos = pool.indexOf(index);
    if (pos < 0) return pool[0];
    return pool[(pos - 1 + pool.length) % pool.length];
  }
  if (!shuffleBag.length || shuffleBag.length !== pool.length) rebuildShuffleBag();
  let pos = shuffleBag.indexOf(index);
  if (pos < 0) {
    rebuildShuffleBag();
    pos = shuffleBag.indexOf(index);
  }
  if (pos < 0) return shuffleBag[0] ?? pool[0];
  return shuffleBag[(pos - 1 + shuffleBag.length) % shuffleBag.length];
}

function playNext({ fromEnded = false } = {}) {
  if (!tracks.length) return;
  if (repeatMode === "one" && fromEnded) {
    if (ready && ytPlayer) {
      ytPlayer.seekTo(0, true);
      ytPlayer.playVideo();
    } else {
      loadTrack(index, true);
    }
    return;
  }
  if (!shuffleOn && repeatMode === "off" && fromEnded) {
    const pool = activePool();
    const pos = pool.indexOf(index);
    if (pos < 0 || pos >= pool.length - 1) {
      setPlayingUI(false);
      saveResume(true);
      return;
    }
  }
  loadTrack(nextIndex(), true);
}

function playPrev() {
  loadTrack(prevIndex(), true);
}

function updateShuffleUI() {
  if (!shuffleBtn) return;
  shuffleBtn.classList.toggle("is-on", shuffleOn);
  shuffleBtn.setAttribute("aria-pressed", String(shuffleOn));
  shuffleBtn.setAttribute("aria-label", shuffleOn ? "Shuffle on" : "Shuffle off");
}

function updateRepeatUI() {
  if (!repeatBtn) return;
  const on = repeatMode !== "off";
  repeatBtn.classList.toggle("is-on", on);
  repeatBtn.setAttribute("aria-pressed", String(on));
  repeatBtn.dataset.mode = repeatMode;
  if (repeatMode === "one") {
    repeatBtn.setAttribute("aria-label", "Repeat one");
    if (repeatBadge) repeatBadge.hidden = false;
  } else if (repeatMode === "all") {
    repeatBtn.setAttribute("aria-label", "Repeat all");
    if (repeatBadge) repeatBadge.hidden = true;
  } else {
    repeatBtn.setAttribute("aria-label", "Repeat off");
    if (repeatBadge) repeatBadge.hidden = true;
  }
}

function clearSleepTimer({ quiet = false } = {}) {
  sleepMinutes = 0;
  sleepEndsAt = 0;
  if (sleepTimerId) {
    clearTimeout(sleepTimerId);
    sleepTimerId = null;
  }
  if (sleepTickId) {
    clearInterval(sleepTickId);
    sleepTickId = null;
  }
  updateSleepUI();
  if (!quiet) showToast("Sleep timer off");
}

function updateSleepUI() {
  if (!sleepBtn) return;
  const on = sleepMinutes > 0 && sleepEndsAt > Date.now();
  sleepBtn.classList.toggle("is-on", on);
  sleepBtn.setAttribute("aria-pressed", String(on));
  sleepBtn.dataset.mins = String(on ? sleepMinutes : 0);

  let labelMins = sleepMinutes;
  if (on) {
    labelMins = Math.max(1, Math.ceil((sleepEndsAt - Date.now()) / 60000));
  }

  if (on) {
    sleepBtn.setAttribute("aria-label", `Sleep timer ${labelMins} min`);
    sleepBtn.title = `Sleep in ~${labelMins} min`;
    if (sleepBadge) {
      sleepBadge.hidden = false;
      sleepBadge.textContent = String(labelMins);
    }
  } else {
    sleepBtn.setAttribute("aria-label", "Sleep timer off");
    sleepBtn.title = "Sleep timer";
    if (sleepBadge) sleepBadge.hidden = true;
  }
}

function armSleepTimer(mins) {
  if (sleepTimerId) {
    clearTimeout(sleepTimerId);
    sleepTimerId = null;
  }
  if (sleepTickId) {
    clearInterval(sleepTickId);
    sleepTickId = null;
  }

  if (!mins) {
    clearSleepTimer();
    return;
  }

  sleepMinutes = mins;
  sleepEndsAt = Date.now() + mins * 60 * 1000;
  sleepTimerId = window.setTimeout(() => {
    try {
      if (ready && ytPlayer) ytPlayer.pauseVideo();
    } catch {
      /* ignore */
    }
    setPlayingUI(false);
    stopProgress();
    sleepMinutes = 0;
    sleepEndsAt = 0;
    sleepTimerId = null;
    if (sleepTickId) {
      clearInterval(sleepTickId);
      sleepTickId = null;
    }
    updateSleepUI();
    showToast("Sleep timer · paused");
    saveResume(true);
  }, mins * 60 * 1000);

  sleepTickId = window.setInterval(updateSleepUI, 20000);
  updateSleepUI();
  showToast(`Sleep · ${mins} min`);
}

function cycleSleepTimer() {
  const order = [0, 15, 30, 60];
  const cur = sleepMinutes > 0 ? sleepMinutes : 0;
  const next = order[(order.indexOf(cur) + 1) % order.length];
  if (!next) clearSleepTimer();
  else armSleepTimer(next);
}

function toastNowPlaying() {
  const track = tracks[index];
  if (!track) return;
  if (lastNowPlayingToastId === track.id) return;
  lastNowPlayingToastId = track.id;
  showToast(`Now playing · ${track.title}`);
}

function toggleShuffle() {
  shuffleOn = !shuffleOn;
  localStorage.setItem("yoyo-shuffle", shuffleOn ? "1" : "0");
  if (shuffleOn) rebuildShuffleBag();
  else shuffleBag = [];
  updateShuffleUI();
  showToast(shuffleOn ? "Shuffle on" : "Shuffle off");
}

function cycleRepeat() {
  repeatMode = repeatMode === "off" ? "all" : repeatMode === "all" ? "one" : "off";
  localStorage.setItem("yoyo-repeat", repeatMode);
  updateRepeatUI();
  showToast(
    repeatMode === "off" ? "Repeat off" : repeatMode === "all" ? "Repeat all" : "Repeat one"
  );
}

function updateLiveStats(online, listening) {
  if (statOnline) statOnline.textContent = String(Math.max(0, online | 0));
  if (statListening) statListening.textContent = String(Math.max(0, listening | 0));
}

function setPresenceVisible(ok) {
  presenceOk = Boolean(ok);
  if (liveStatsEl) liveStatsEl.hidden = !presenceOk;
}

async function pingPresence() {
  try {
    const res = await fetch("/api/presence", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: visitorId || undefined, listening: isListening }),
      keepalive: true,
    });
    if (!res.ok) {
      setPresenceVisible(false);
      return;
    }
    const data = await res.json();
    if (data.id && data.id !== visitorId) {
      visitorId = data.id;
      sessionStorage.setItem("yoyo-visitor-id", visitorId);
    }
    updateLiveStats(data.online, data.listening);
    setPresenceVisible(true);
  } catch {
    setPresenceVisible(false);
  }
}

function startPresence() {
  stopPresence();
  pingPresence();
  presenceTimer = window.setInterval(pingPresence, 5000);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") pingPresence();
  });
  window.addEventListener("pagehide", () => {
    if (!visitorId || !navigator.sendBeacon) return;
    const blob = new Blob(
      [JSON.stringify({ id: visitorId, listening: false, leave: true })],
      { type: "application/json" }
    );
    navigator.sendBeacon("/api/presence", blob);
  });
}

function stopPresence() {
  if (presenceTimer) {
    clearInterval(presenceTimer);
    presenceTimer = null;
  }
}

const QUOTE_INTERVAL_MS = 7000;
const STORY_INTERVAL_MS = 6500;

function pad(n) {
  return String(n).padStart(2, "0");
}

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${pad(s)}`;
}

function updateClock() {
  const now = new Date();
  let h = now.getHours();
  const m = now.getMinutes();
  const ampm = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  clockH.textContent = pad(h);
  clockM.textContent = pad(m);
  clockAmPm.textContent = ampm;
}

function preloadArt(src) {
  const img = new Image();
  img.src = src;
}

function setBackground(art, { instant = false } = {}) {
  if (!art || art === currentArt) return;
  currentArt = art;

  const next = useBgA ? bgB : bgA;
  const prev = useBgA ? bgA : bgB;

  next.style.backgroundImage = `url("${art}")`;
  if (instant) {
    prev.classList.remove("is-active");
    next.classList.add("is-active");
  } else {
    next.classList.add("is-active");
    prev.classList.remove("is-active");
  }
  useBgA = !useBgA;

  const upcoming = tracks[(index + 1) % tracks.length].art;
  preloadArt(upcoming);
}

function renderQuote(quote, { animate = true } = {}) {
  if (!quote || !quoteEl || !quoteText) return;

  const apply = () => {
    quoteText.textContent = quote.text;
    quoteEl.classList.remove("is-swap");
  };

  if (!animate) {
    apply();
    return;
  }

  quoteEl.classList.add("is-swap");
  window.setTimeout(apply, 280);
}

function renderStory(line, { animate = true } = {}) {
  if (!line || !storyLine || !storyEl) return;

  const apply = () => {
    storyLine.textContent = line;
    storyEl.classList.remove("is-swap");
  };

  if (!animate) {
    apply();
    return;
  }

  storyEl.classList.add("is-swap");
  window.setTimeout(apply, 320);
}

function showTrackQuote(reset = true) {
  if (!quoteEl || !quoteText) return;
  const quotes = story1947.length
    ? story1947.map((text) => ({ text, cite: "Yo Yo Honey Singh" }))
    : tracks[index].quotes || [];
  if (!quotes.length) return;
  if (reset) quoteIndex = 0;
  renderQuote(quotes[quoteIndex % quotes.length], { animate: !reset });
}

function advanceQuote() {
  if (!quoteEl || !quoteText) return;
  const quotes = story1947.length
    ? story1947.map((text) => ({ text, cite: "Yo Yo Honey Singh" }))
    : tracks[index].quotes || [];
  if (quotes.length < 2) return;
  quoteIndex = (quoteIndex + 1) % quotes.length;
  renderQuote(quotes[quoteIndex], { animate: true });
}

function advanceStory() {
  storyIndex = (storyIndex + 1) % story1947.length;
  renderStory(story1947[storyIndex], { animate: true });
}

function startQuotes() {
  if (!quoteEl || !quoteText) return;
  stopQuotes();
  quoteTimer = window.setInterval(advanceQuote, QUOTE_INTERVAL_MS);
}

function stopQuotes() {
  if (quoteTimer) {
    clearInterval(quoteTimer);
    quoteTimer = null;
  }
}

function startStory() {
  if (!storyLine || !storyEl) return;
  stopStory();
  storyTimer = window.setInterval(advanceStory, STORY_INTERVAL_MS);
}

function stopStory() {
  if (storyTimer) {
    clearInterval(storyTimer);
    storyTimer = null;
  }
}

function setPlayingUI(isPlaying) {
  isListening = Boolean(isPlaying);
  playerShell.classList.toggle("is-playing", isPlaying);
  iconPlay.classList.toggle("is-hidden", isPlaying);
  iconPause.classList.toggle("is-hidden", !isPlaying);
  playBtn.setAttribute("aria-label", isPlaying ? "Pause" : "Play");
  if (isPlaying) startQuotes();
  else stopQuotes();
  pingPresence();
}

function buildQueue() {
  queueList.innerHTML = "";
  const q = queueQuery.trim().toLowerCase();
  const visible = tracks
    .map((track, i) => ({ track, i }))
    .filter(({ track }) => trackMatchesFilters(track))
    .filter(({ track }) => queueFilter !== "liked" || isFavorite(track.id))
    .filter(({ track }) => {
      if (!q) return true;
      return (
        track.title.toLowerCase().includes(q) ||
        track.artist.toLowerCase().includes(q)
      );
    });

  visible.forEach(({ track, i }) => {
    const li = document.createElement("li");
    li.className = "queue__row";

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "queue__item" + (i === index ? " is-active" : "");
    btn.dataset.index = String(i);

    const thumb = document.createElement("img");
    thumb.className = "queue__thumb";
    thumb.src = track.art;
    thumb.alt = "";
    thumb.loading = "lazy";

    const num = document.createElement("span");
    num.className = "queue__num";
    num.textContent = pad(i + 1);

    const song = document.createElement("span");
    song.className = "queue__song";
    const title = document.createElement("span");
    title.className = "queue__song-title";
    title.textContent = track.title;
    const artist = document.createElement("span");
    artist.className = "queue__song-artist";
    artist.textContent = track.artist;
    song.append(title, artist);

    btn.append(thumb, num, song);
    btn.addEventListener("click", () => {
      loadTrack(i, true);
      setQueueOpen(false);
    });

    const heart = document.createElement("button");
    heart.type = "button";
    heart.className = "queue__fav" + (isFavorite(track.id) ? " is-on" : "");
    heart.setAttribute("data-track-id", String(track.id));
    heart.setAttribute("aria-label", isFavorite(track.id) ? "Unlike song" : "Like song");
    heart.innerHTML =
      '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M12.1 20.3S4.5 15.6 2.4 11.2C.8 8.4 1.9 4.9 5.2 3.9c1.9-.6 3.9.1 5.1 1.6L12 7l1.7-1.5C14.9 4 16.9 3.3 18.8 3.9c3.3 1 4.4 4.5 2.8 7.3-2.1 4.4-9.5 9.1-9.5 9.1Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>';
    heart.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      toggleFavorite(track.id);
    });
    heart.addEventListener("pointerup", (e) => {
      e.stopPropagation();
    });

    li.append(btn, heart);
    queueList.appendChild(li);
  });

  const likedCount = favorites.size;
  const filterLabel = filterParts().join(" · ") || null;
  if (q) {
    queueCount.textContent = `${visible.length} found`;
  } else if (queueFilter === "liked") {
    queueCount.textContent = `${visible.length} liked`;
  } else if (filterLabel) {
    queueCount.textContent = likedCount
      ? `${filterLabel} · ${visible.length} · ${likedCount} liked`
      : `${filterLabel} · ${visible.length} tracks`;
  } else {
    queueCount.textContent = likedCount
      ? `${tracks.length} tracks · ${likedCount} liked`
      : `${tracks.length} tracks`;
  }

  if (queueEmpty) {
    if (q && visible.length === 0) {
      queueEmpty.hidden = false;
      queueEmpty.textContent = "No matches — try another search.";
    } else if (queueFilter === "liked" && visible.length === 0) {
      queueEmpty.hidden = false;
      queueEmpty.textContent = "No liked songs yet — tap ♥ on a track.";
    } else if ((moodFilter || eraFilter || likedRadio) && visible.length === 0) {
      queueEmpty.hidden = false;
      queueEmpty.textContent = likedRadio
        ? "No liked tracks for this filter — tap Liked radio to clear."
        : "No tracks for this filter — tap again to clear.";
    } else {
      queueEmpty.hidden = true;
    }
  }
}

function highlightQueue() {
  queueList.querySelectorAll(".queue__item").forEach((el) => {
    const i = Number(el.dataset.index);
    el.classList.toggle("is-active", i === index);
  });
}

function setQueueFilter(filter) {
  queueFilter = filter === "liked" ? "liked" : "all";
  tabAll?.classList.toggle("is-active", queueFilter === "all");
  tabLiked?.classList.toggle("is-active", queueFilter === "liked");
  buildQueue();
}

function setQueueOpen(open) {
  queueOpen = open;
  queueEl.hidden = !open;
  queueToggle.classList.toggle("is-open", open);
  queueToggle.setAttribute("aria-expanded", String(open));
  if (open) {
    window.setTimeout(() => queueSearch?.focus?.(), 50);
  }
}

function setKeysheetOpen(open) {
  if (!keysheetEl) return;
  keysheetEl.hidden = !open;
  helpBtn?.classList.toggle("is-on", Boolean(open));
}

function toggleKeysheet() {
  setKeysheetOpen(Boolean(keysheetEl?.hidden));
}

function updateMeta({ instantBg = false } = {}) {
  const track = tracks[index];
  if (!track) return;
  trackTitle.textContent = track.title;
  trackArtist.textContent = track.artist;
  timeCurrent.textContent = "0:00";
  timeTotal.textContent = "0:00";
  setSeekProgress(0);
  document.documentElement.style.setProperty("--ember", track.accent);

  const titles = trackTitle.parentElement;
  titles.style.animation = "none";
  void titles.offsetWidth;
  titles.style.animation = "";

  discImg.src = track.art;
  trackDisc.classList.remove("is-swap");
  void trackDisc.offsetWidth;
  trackDisc.classList.add("is-swap");

  setBackground(track.art, { instant: instantBg });
  showTrackQuote(true);
  highlightQueue();
  updateFavUI();
  syncUrlToTrack();
  saveResume(true);
}

function setSeekProgress(pct) {
  const value = Math.max(0, Math.min(100, Number(pct) || 0));
  seek.value = String(value);
  seek.style.setProperty("--seek-progress", `${value}%`);
  const dock = seek.closest(".dock");
  if (dock) dock.style.setProperty("--seek-progress", `${value}%`);
}

function syncProgress() {
  if (!ready || !ytPlayer || seeking) return;
  const duration = ytPlayer.getDuration?.() || 0;
  const current = ytPlayer.getCurrentTime?.() || 0;
  if (duration > 0) {
    setSeekProgress((current / duration) * 100);
    timeTotal.textContent = formatTime(duration);
  }
  timeCurrent.textContent = formatTime(current);
  if (isListening) saveResume(false);
}

function updateVolumeUI() {
  const shown = muted ? 0 : volume;
  if (volumeEl) {
    volumeEl.value = String(shown);
    volumeEl.style.setProperty("--vol-progress", `${shown}%`);
  }
  const isSilent = muted || volume === 0;
  iconVol?.classList.toggle("is-hidden", isSilent);
  iconMute?.classList.toggle("is-hidden", !isSilent);
  muteBtn?.setAttribute("aria-pressed", String(isSilent));
  muteBtn?.setAttribute("aria-label", isSilent ? "Unmute" : "Mute");
}

function applyVolumeToPlayer() {
  if (!ready || !ytPlayer) return;
  if (muted || volume === 0) {
    ytPlayer.mute?.();
    ytPlayer.setVolume?.(0);
  } else {
    ytPlayer.unMute?.();
    ytPlayer.setVolume?.(volume);
  }
}

function setVolumeLevel(next, { fromMuteToggle = false } = {}) {
  volume = Math.min(100, Math.max(0, Math.round(Number(next) || 0)));
  if (!fromMuteToggle) {
    if (volume > 0) {
      muted = false;
      volumeBeforeMute = volume;
    } else {
      muted = true;
    }
  }
  localStorage.setItem("yoyo-volume", String(volumeBeforeMute || volume || 80));
  localStorage.setItem("yoyo-muted", muted ? "1" : "0");
  updateVolumeUI();
  applyVolumeToPlayer();
}

function toggleMute() {
  if (muted || volume === 0) {
    muted = false;
    volume = volumeBeforeMute || 80;
  } else {
    volumeBeforeMute = volume || 80;
    muted = true;
  }
  localStorage.setItem("yoyo-muted", muted ? "1" : "0");
  localStorage.setItem("yoyo-volume", String(volumeBeforeMute || 80));
  updateVolumeUI();
  applyVolumeToPlayer();
}

function nudgeVolume(delta) {
  if (muted && delta > 0) muted = false;
  setVolumeLevel((muted ? 0 : volume) + delta);
}

function startProgress() {
  stopProgress();
  progressTimer = window.setInterval(syncProgress, 400);
}

function stopProgress() {
  if (progressTimer) {
    clearInterval(progressTimer);
    progressTimer = null;
  }
}

function loadTrack(i, autoplay = false) {
  if (!tracks.length) return;
  index = (i + tracks.length) % tracks.length;
  lastNowPlayingToastId = null;
  updateMeta();
  if (!ready || !ytPlayer) return;

  if (autoplay) {
    ytPlayer.loadVideoById(tracks[index].youtubeId);
  } else {
    ytPlayer.cueVideoById(tracks[index].youtubeId);
    setPlayingUI(false);
    stopProgress();
  }
}

function togglePlay() {
  if (!ready || !ytPlayer) {
    showToast("Loading player…");
    return;
  }
  const state = ytPlayer.getPlayerState();
  if (state === YT.PlayerState.PLAYING) {
    ytPlayer.pauseVideo();
  } else {
    if (muted || volume === 0) {
      showToast("Unmute to hear");
    }
    ytPlayer.playVideo();
  }
}

function seekBy(delta) {
  if (!ready || !ytPlayer) return;
  const current = ytPlayer.getCurrentTime?.() || 0;
  const duration = ytPlayer.getDuration?.() || 0;
  const next = Math.max(0, Math.min(duration, current + delta));
  ytPlayer.seekTo(next, true);
  syncProgress();
  saveResume(true);
}

function onYouTubeIframeAPIReady() {
  if (!tracks.length) {
    showToast("No playable tracks left");
    return;
  }
  ytPlayer = new YT.Player("yt-player", {
    height: "200",
    width: "200",
    videoId: tracks[index]?.youtubeId || tracks[0].youtubeId,
    playerVars: {
      autoplay: 0,
      controls: 0,
      disablekb: 1,
      fs: 0,
      rel: 0,
      modestbranding: 1,
      playsinline: 1,
      iv_load_policy: 3,
    },
    events: {
      onReady: () => {
        setTransportReady(true);
        updateMeta({ instantBg: true });
        applyVolumeToPlayer();
        updateVolumeUI();
        if (resumeSeekSec > 3) {
          try {
            ytPlayer.seekTo(resumeSeekSec, true);
          } catch {
            /* ignore */
          }
          resumeSeekSec = 0;
        }
      },
      onError: (event) => {
        const code = event?.data;
        const embedBlocked = code === 101 || code === 150 || code === 153;
        const missing = code === 100 || code === 2;
        dropCurrentTrack({
          autoplay: true,
          reason: embedBlocked
            ? "Track blocks embedding — skipping"
            : missing
              ? "Track unavailable — skipping"
              : "Couldn’t play — skipping",
        });
      },
      onStateChange: (event) => {
        if (event.data === YT.PlayerState.PLAYING) {
          setPlayingUI(true);
          startProgress();
          toastNowPlaying();
        }
        if (event.data === YT.PlayerState.PAUSED) {
          setPlayingUI(false);
          stopProgress();
          syncProgress();
          saveResume(true);
        }
        if (event.data === YT.PlayerState.ENDED) {
          setPlayingUI(false);
          stopProgress();
          playNext({ fromEnded: true });
        }
      },
    },
  });
}

window.onYouTubeIframeAPIReady = onYouTubeIframeAPIReady;

function loadYouTubeApi() {
  if (window.YT && window.YT.Player) {
    onYouTubeIframeAPIReady();
    return;
  }
  const tag = document.createElement("script");
  tag.src = "https://www.youtube.com/iframe_api";
  document.head.appendChild(tag);
}

playBtn.addEventListener("click", togglePlay);
prevBtn.addEventListener("click", () => playPrev());
nextBtn.addEventListener("click", () => playNext());
shuffleBtn?.addEventListener("click", toggleShuffle);
repeatBtn?.addEventListener("click", cycleRepeat);
sleepBtn?.addEventListener("click", () => cycleSleepTimer());
queueToggle.addEventListener("click", () => setQueueOpen(!queueOpen));
favBtn?.addEventListener("click", (e) => {
  e.preventDefault();
  e.stopPropagation();
  const track = tracks[index];
  if (track) toggleFavorite(track.id);
});
shareBtn?.addEventListener("click", (e) => {
  e.preventDefault();
  shareApp();
});
helpBtn?.addEventListener("click", (e) => {
  e.preventDefault();
  toggleKeysheet();
});
keysheetClose?.addEventListener("click", () => setKeysheetOpen(false));
keysheetEl?.addEventListener("click", (e) => {
  if (e.target === keysheetEl) setKeysheetOpen(false);
});
tabAll?.addEventListener("click", () => setQueueFilter("all"));
tabLiked?.addEventListener("click", () => setQueueFilter("liked"));
queueSearch?.addEventListener("input", () => {
  queueQuery = queueSearch.value || "";
  buildQueue();
});
dailyDropBtn?.addEventListener("click", () => playDailyDrop());
moreLikeBtn?.addEventListener("click", () => moreLikeThis());
likedRadioBtn?.addEventListener("click", () => toggleLikedRadio());
filtersToggle?.addEventListener("click", () => toggleFiltersPanel());
moodButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const mood = btn.dataset.mood;
    if (mood) setMoodFilter(mood, { play: true });
  });
});
eraButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const era = btn.dataset.era;
    if (era) setEraFilter(era, { play: true });
  });
});
muteBtn?.addEventListener("click", toggleMute);
volumeEl?.addEventListener("input", () => {
  setVolumeLevel(volumeEl.value);
});

seek.addEventListener("pointerdown", () => {
  seeking = true;
});
seek.addEventListener("pointerup", () => {
  seeking = false;
  if (!ready || !ytPlayer) return;
  const duration = ytPlayer.getDuration?.() || 0;
  if (duration > 0) {
    ytPlayer.seekTo((Number(seek.value) / 100) * duration, true);
    saveResume(true);
  }
});
seek.addEventListener("input", () => {
  setSeekProgress(seek.value);
  if (!ready || !ytPlayer) return;
  const duration = ytPlayer.getDuration?.() || 0;
  if (duration > 0) {
    timeCurrent.textContent = formatTime((Number(seek.value) / 100) * duration);
  }
});

window.addEventListener("keydown", (e) => {
  if (e.target.matches("input, textarea, [contenteditable]")) return;
  const key = e.key.toLowerCase();

  if (e.code === "Space") {
    e.preventDefault();
    togglePlay();
  } else if (e.key === "ArrowLeft") {
    e.preventDefault();
    seekBy(-5);
  } else if (e.key === "ArrowRight") {
    e.preventDefault();
    seekBy(5);
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    nudgeVolume(5);
  } else if (e.key === "ArrowDown") {
    e.preventDefault();
    nudgeVolume(-5);
  } else if (key === "m") {
    toggleMute();
  } else if (key === "f") {
    const track = tracks[index];
    if (track) toggleFavorite(track.id);
  } else if (key === "s") {
    shareApp();
  } else if (key === "n") {
    playNext();
  } else if (key === "p") {
    playPrev();
  } else if (key === "h") {
    toggleShuffle();
  } else if (key === "r") {
    cycleRepeat();
  } else if (key === "t") {
    cycleSleepTimer();
  } else if (key === "q") {
    setQueueOpen(!queueOpen);
  } else if (key === "l") {
    toggleLikedRadio();
  } else if (e.key === "?" || (e.key === "/" && e.shiftKey)) {
    e.preventDefault();
    toggleKeysheet();
  } else if (e.key === "Escape") {
    if (keysheetEl && !keysheetEl.hidden) {
      setKeysheetOpen(false);
    } else if (queueOpen) {
      setQueueOpen(false);
    } else if (discoverEl?.classList.contains("is-filters-open")) {
      setFiltersOpen(false);
    }
  }
});

window.addEventListener(
  "touchmove",
  (e) => {
    if (
      e.target.closest(".queue__list") ||
      e.target.closest(".dock") ||
      e.target.closest(".topbar__actions") ||
      e.target.closest(".topbar__social") ||
      e.target === seek ||
      e.target === volumeEl ||
      e.target.closest(".dock__volume") ||
      e.target.closest(".queue__search") ||
      e.target.closest(".discover") ||
      e.target.closest(".follow") ||
      e.target.closest(".keysheet")
    ) {
      return;
    }
    e.preventDefault();
  },
  { passive: false }
);

window.addEventListener("pagehide", () => saveResume(true));

purgeBlockedTracks();
applyDeepLinkOrResume();
if (index >= tracks.length) index = 0;
if (likedRadio && !favorites.size) {
  likedRadio = false;
  try {
    localStorage.setItem("yoyo-liked-radio", "0");
  } catch {
    /* ignore */
  }
}
if (shuffleOn) rebuildShuffleBag();
updateShuffleUI();
updateRepeatUI();
updateSleepUI();
updateLikedRadioUI();
setPresenceVisible(false);
updateDailyDropUI();
updateMoodUI();
updateEraUI();
updateFilterChrome();
updatePlaylistCountUI();
updateVolumeUI();
updateFavUI();
tracks.forEach((t) => preloadArt(t.art));
buildQueue();
updateClock();
setInterval(updateClock, 1000);
renderStory(story1947[0], { animate: false });
startStory();
showTrackQuote(true);
startQuotes();
updateMeta({ instantBg: true });
setTransportReady(false);
startPresence();
loadYouTubeApi();
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
