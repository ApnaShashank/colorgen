// Data for 700 beautiful palettes
const palettes = [
  {
    name: "Pastel Dream",
    colors: ["#fdfd96", "#ffb7b2", "#ffdac1", "#e2f0cb"],
    likes: "1.2k",
    time: "2026-02-25",
    darkText: [true, true, true, true]
  },
  {
    name: "Ocean Deep",
    colors: ["#03045e", "#0077b6", "#00b4d8", "#90e0ef"],
    likes: "854",
    time: "2026-02-25",
    darkText: [false, false, false, true]
  },
  {
    name: "Vintage Autumn",
    colors: ["#cb997e", "#ddb892", "#ffe8d6", "#b7b7a4"],
    likes: "2.1k",
    time: "2026-02-25",
    darkText: [false, true, true, true]
  },
  {
    name: "Neon Nights",
    colors: ["#ff00ff", "#00ffff", "#ff00aa", "#390099"],
    likes: "3.4k",
    time: "2026-02-24",
    darkText: [true, true, true, false]
  },
  {
    name: "Forest Whisper",
    colors: ["#2d6a4f", "#40916c", "#52b788", "#74c69d"],
    likes: "942",
    time: "2026-02-24",
    darkText: [false, false, true, true]
  },
  {
    name: "Sunset Glow",
    colors: ["#ff7b00", "#ff8800", "#ff9500", "#ffa200"],
    likes: "1.8k",
    time: "2026-02-23",
    darkText: [false, true, true, true]
  },
  {
    name: "Dark Elegance",
    colors: ["#2b2d42", "#8d99ae", "#edf2f4", "#ef233c"],
    likes: "4.5k",
    time: "2026-02-22",
    darkText: [false, true, true, false]
  },
  {
    name: "Berry Smooth",
    colors: ["#7209b7", "#560bad", "#480ca8", "#3a0ca3"],
    likes: "672",
    time: "2026-02-21",
    darkText: [false, false, false, false]
  },
  // New palettes start here
  {
    name: "Coral Reef",
    colors: ["#ff6b6b", "#4ecdc4", "#45b7d1", "#96ceb4"],
    likes: "2.3k",
    time: "2026-02-26",
    darkText: [false, true, true, true]
  },
  {
    name: "Lavender Fields",
    colors: ["#8a4fff", "#b19cd9", "#d8bfd8", "#e6e6fa"],
    likes: "1.7k",
    time: "2026-02-25",
    darkText: [false, false, true, true]
  },
  {
    name: "Mint Fresh",
    colors: ["#a2f5bf", "#67e6dc", "#48dbfb", "#1dd1a1"],
    likes: "3.1k",
    time: "9 hours ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Rustic Copper",
    colors: ["#b84007", "#d4822a", "#e6b36a", "#f0d1a1"],
    likes: "1.4k",
    time: "10 hours ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Ice Blue",
    colors: ["#74b9ff", "#0984e3", "#00cec9", "#00b894"],
    likes: "2.8k",
    time: "11 hours ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Peach Melba",
    colors: ["#ff9aa2", "#ffb7b2", "#ffdac1", "#ffefdb"],
    likes: "1.9k",
    time: "13 hours ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Midnight Sky",
    colors: ["#130f40", "#1e2761", "#30336b", "#686de0"],
    likes: "3.7k",
    time: "14 hours ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Golden Hour",
    colors: ["#ff9f43", "#feca57", "#ff6b6b", "#48dbfb"],
    likes: "2.2k",
    time: "15 hours ago",
    darkText: [false, true, false, true]
  },
  {
    name: "Sage Wisdom",
    colors: ["#5d8c64", "#7a9b76", "#97a988", "#b4b89a"],
    likes: "1.1k",
    time: "16 hours ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Ruby Red",
    colors: ["#c0392b", "#e74c3c", "#ff6b6b", "#ff8e8e"],
    likes: "2.5k",
    time: "17 hours ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Arctic White",
    colors: ["#f8f9fa", "#e9ecef", "#dee2e6", "#ced4da"],
    likes: "932",
    time: "18 hours ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Tropical Paradise",
    colors: ["#00b894", "#00cec9", "#0984e3", "#6c5ce7"],
    likes: "3.4k",
    time: "19 hours ago",
    darkText: [true, true, false, false]
  },
  {
    name: "Mauve Magic",
    colors: ["#9b59b6", "#8e44ad", "#9b59b6", "#d6a2e8"],
    likes: "1.6k",
    time: "20 hours ago",
    darkText: [false, false, false, true]
  },
  {
    name: "Desert Sand",
    colors: ["#d7ccc8", "#bcaaa4", "#a1887f", "#8d6e63"],
    likes: "845",
    time: "21 hours ago",
    darkText: [true, true, false, false]
  },
  {
    name: "Electric Blue",
    colors: ["#3498db", "#2980b9", "#1abc9c", "#16a085"],
    likes: "2.9k",
    time: "22 hours ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Cherry Blossom",
    colors: ["#ff6b9d", "#ff8eac", "#ffb1bb", "#ffd4ca"],
    likes: "2.0k",
    time: "1 day ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Emerald Forest",
    colors: ["#27ae60", "#2ecc71", "#1abc9c", "#16a085"],
    likes: "1.8k",
    time: "1 day ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Sunflower Fields",
    colors: ["#f1c40f", "#f39c12", "#e67e22", "#d35400"],
    likes: "2.4k",
    time: "1 day ago",
    darkText: [true, true, true, false]
  },
  {
    name: "Amethyst Purple",
    colors: ["#9b59b6", "#8e44ad", "#9b59b6", "#8e44ad"],
    likes: "1.3k",
    time: "2 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Coral Sunset",
    colors: ["#ff6b6b", "#ff7675", "#fd79a8", "#fdcb6e"],
    likes: "2.6k",
    time: "2 days ago",
    darkText: [false, false, false, true]
  },
  {
    name: "Mint Chocolate",
    colors: ["#2ecc71", "#27ae60", "#e67e22", "#d35400"],
    likes: "967",
    time: "2 days ago",
    darkText: [false, false, true, false]
  },
  {
    name: "Steel Blue",
    colors: ["#34495e", "#2c3e50", "#3498db", "#2980b9"],
    likes: "1.5k",
    time: "2 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Rose Gold",
    colors: ["#e84393", "#fd79a8", "#fab1a0", "#fdcb6e"],
    likes: "2.7k",
    time: "2 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Ocean Breeze",
    colors: ["#00cec9", "#00b894", "#0984e3", "#00cec9"],
    likes: "2.1k",
    time: "3 days ago",
    darkText: [true, true, false, true]
  },
  {
    name: "Lemon Lime",
    colors: ["#f1c40f", "#2ecc71", "#f39c12", "#e67e22"],
    likes: "1.4k",
    time: "3 days ago",
    darkText: [true, false, true, true]
  },
  {
    name: "Midnight Purple",
    colors: ["#6c5ce7", "#5f3dc4", "#4b2e83", "#332255"],
    likes: "3.2k",
    time: "3 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Candy Crush",
    colors: ["#ff6b6b", "#4ecdc4", "#45b7d1", "#ff9f43"],
    likes: "2.3k",
    time: "3 days ago",
    darkText: [false, true, true, true]
  },
  {
    name: "Autumn Leaves",
    colors: ["#e17055", "#fdcb6e", "#e17055", "#00b894"],
    likes: "1.7k",
    time: "4 days ago",
    darkText: [false, true, false, true]
  },
  {
    name: "Cyan Sky",
    colors: ["#00cec9", "#00b894", "#0984e3", "#6c5ce7"],
    likes: "2.5k",
    time: "4 days ago",
    darkText: [true, true, false, false]
  },
  {
    name: "Berry Burst",
    colors: ["#6c5ce7", "#a29bfe", "#fd79a8", "#fdcb6e"],
    likes: "1.9k",
    time: "4 days ago",
    darkText: [false, false, false, true]
  },
  {
    name: "Forest Green",
    colors: ["#27ae60", "#2ecc71", "#1abc9c", "#16a085"],
    likes: "1.2k",
    time: "4 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Sunset Orange",
    colors: ["#e17055", "#fdcb6e", "#e17055", "#d63031"],
    likes: "2.8k",
    time: "5 days ago",
    darkText: [false, true, false, false]
  },
  {
    name: "Lavender Mist",
    colors: ["#a29bfe", "#6c5ce7", "#74b9ff", "#0984e3"],
    likes: "1.6k",
    time: "5 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Pistachio Dream",
    colors: ["#55efc4", "#00b894", "#00cec9", "#81ecec"],
    likes: "2.0k",
    time: "5 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Royal Purple",
    colors: ["#6c5ce7", "#5f3dc4", "#4b2e83", "#332255"],
    likes: "3.1k",
    time: "5 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Tropical Teal",
    colors: ["#00b894", "#00cec9", "#55efc4", "#81ecec"],
    likes: "2.4k",
    time: "6 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Coral Pink",
    colors: ["#ff7675", "#fd79a8", "#fdcb6e", "#e17055"],
    likes: "1.8k",
    time: "6 days ago",
    darkText: [false, false, true, false]
  },
  {
    name: "Mint Green",
    colors: ["#55efc4", "#00b894", "#00cec9", "#81ecec"],
    likes: "2.2k",
    time: "6 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Sunset Red",
    colors: ["#d63031", "#e17055", "#fdcb6e", "#e17055"],
    likes: "2.6k",
    time: "6 days ago",
    darkText: [false, false, true, false]
  },
  {
    name: "Ocean Blue",
    colors: ["#0984e3", "#74b9ff", "#00b894", "#00cec9"],
    likes: "2.9k",
    time: "7 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Lavender Purple",
    colors: ["#a29bfe", "#6c5ce7", "#5f3dc4", "#4b2e83"],
    likes: "1.5k",
    time: "7 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Mint Teal",
    colors: ["#55efc4", "#00b894", "#00cec9", "#81ecec"],
    likes: "2.3k",
    time: "7 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Sunset Gold",
    colors: ["#fdcb6e", "#e17055", "#d63031", "#00b894"],
    likes: "2.1k",
    time: "7 days ago",
    darkText: [true, false, false, true]
  },
  {
    name: "Ocean Turquoise",
    colors: ["#00cec9", "#00b894", "#55efc4", "#81ecec"],
    likes: "2.7k",
    time: "8 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Lavender Blue",
    colors: ["#74b9ff", "#0984e3", "#6c5ce7", "#a29bfe"],
    likes: "1.9k",
    time: "8 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Mint Blue",
    colors: ["#55efc4", "#00b894", "#00cec9", "#74b9ff"],
    likes: "2.4k",
    time: "8 days ago",
    darkText: [true, true, true, false]
  },
  {
    name: "Sunset Pink",
    colors: ["#fd79a8", "#fdcb6e", "#e17055", "#d63031"],
    likes: "2.8k",
    time: "8 days ago",
    darkText: [false, true, false, false]
  },
  // Additional 50 palettes
  {
    name: "Velvet Wine",
    colors: ["#6f2232", "#950740", "#c3073f", "#e23a52"],
    likes: "1.9k",
    time: "9 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Ocean Mist",
    colors: ["#6a8caf", "#84a9ac", "#a2c4c9", "#d1e8e2"],
    likes: "2.3k",
    time: "9 days ago",
    darkText: [false, true, true, true]
  },
  {
    name: "Golden Sand",
    colors: ["#e0c38c", "#d4a574", "#c99e69", "#bb9457"],
    likes: "1.7k",
    time: "10 days ago",
    darkText: [true, true, true, false]
  },
  {
    name: "Mint Candy",
    colors: ["#a8e6cf", "#dcedc1", "#ffd3b6", "#ffaaa5"],
    likes: "3.2k",
    time: "10 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Deep Forest",
    colors: ["#1e555c", "#134046", "#0e3339", "#09262d"],
    likes: "1.4k",
    time: "11 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Coral Blush",
    colors: ["#ff9aa2", "#ffb7b2", "#ffdac1", "#ffefdb"],
    likes: "2.6k",
    time: "11 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Lavender Dream",
    colors: ["#d5b3e2", "#c49ae6", "#b385ea", "#a270ee"],
    likes: "2.1k",
    time: "12 days ago",
    darkText: [true, true, false, false]
  },
  {
    name: "Sunset Coral",
    colors: ["#ff6b6b", "#ff7675", "#fd79a8", "#fdcb6e"],
    likes: "2.8k",
    time: "12 days ago",
    darkText: [false, false, false, true]
  },
  {
    name: "Mint Chocolate",
    colors: ["#2ecc71", "#27ae60", "#e67e22", "#d35400"],
    likes: "1.8k",
    time: "13 days ago",
    darkText: [false, false, true, false]
  },
  {
    name: "Ocean Wave",
    colors: ["#0a3d62", "#1e5578", "#326da3", "#4a85c9"],
    likes: "2.4k",
    time: "13 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Berry Crush",
    colors: ["#8e056c", "#a82180", "#c23d94", "#dc59a8"],
    likes: "1.9k",
    time: "14 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Peach Cream",
    colors: ["#ffd8be", "#ffc6a5", "#ffb48c", "#ffa273"],
    likes: "2.2k",
    time: "14 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Mint Fresh",
    colors: ["#a2f5bf", "#67e6dc", "#48dbfb", "#1dd1a1"],
    likes: "3.1k",
    time: "15 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Desert Rose",
    colors: ["#e85a4f", "#f4978e", "#f8ad9d", "#fed9b7"],
    likes: "1.7k",
    time: "15 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Ocean Deep",
    colors: ["#03045e", "#023e8a", "#0077b6", "#0096c7"],
    likes: "2.9k",
    time: "16 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Lemon Zest",
    colors: ["#fff200", "#ffde00", "#ffca00", "#ffb600"],
    likes: "2.0k",
    time: "16 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Mint Ice",
    colors: ["#d1f2eb", "#a3e4d7", "#76d7c4", "#48c9b0"],
    likes: "2.3k",
    time: "17 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Coral Sunset",
    colors: ["#ff6b6b", "#ff7675", "#fd79a8", "#fdcb6e"],
    likes: "2.6k",
    time: "17 days ago",
    darkText: [false, false, false, true]
  },
  {
    name: "Forest Moss",
    colors: ["#3d5a3c", "#5a7a59", "#779a76", "#94ba93"],
    likes: "1.5k",
    time: "18 days ago",
    darkText: [false, false, false, true]
  },
  {
    name: "Sunset Glow",
    colors: ["#ff7b00", "#ff8800", "#ff9500", "#ffa200"],
    likes: "2.7k",
    time: "18 days ago",
    darkText: [false, true, true, true]
  },
  {
    name: "Lavender Mist",
    colors: ["#e6e6fa", "#d8bfd8", "#cba0d8", "#bd80d8"],
    likes: "1.8k",
    time: "19 days ago",
    darkText: [true, true, true, false]
  },
  {
    name: "Ocean Blue",
    colors: ["#0984e3", "#74b9ff", "#00b894", "#00cec9"],
    likes: "2.9k",
    time: "19 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Berry Smooth",
    colors: ["#7209b7", "#560bad", "#480ca8", "#3a0ca3"],
    likes: "2.1k",
    time: "20 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Mint Green",
    colors: ["#55efc4", "#00b894", "#00cec9", "#81ecec"],
    likes: "2.2k",
    time: "20 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Sunset Red",
    colors: ["#d63031", "#e17055", "#fdcb6e", "#e17055"],
    likes: "2.6k",
    time: "21 days ago",
    darkText: [false, false, true, false]
  },
  {
    name: "Coral Reef",
    colors: ["#ff6b6b", "#4ecdc4", "#45b7d1", "#96ceb4"],
    likes: "2.3k",
    time: "21 days ago",
    darkText: [false, true, true, true]
  },
  {
    name: "Lavender Fields",
    colors: ["#8a4fff", "#b19cd9", "#d8bfd8", "#e6e6fa"],
    likes: "1.7k",
    time: "22 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Mint Chocolate",
    colors: ["#2ecc71", "#27ae60", "#e67e22", "#d35400"],
    likes: "1.9k",
    time: "22 days ago",
    darkText: [false, false, true, false]
  },
  {
    name: "Ocean Breeze",
    colors: ["#00cec9", "#00b894", "#0984e3", "#00cec9"],
    likes: "2.1k",
    time: "23 days ago",
    darkText: [true, true, false, true]
  },
  {
    name: "Lemon Lime",
    colors: ["#f1c40f", "#2ecc71", "#f39c12", "#e67e22"],
    likes: "1.4k",
    time: "23 days ago",
    darkText: [true, false, true, true]
  },
  {
    name: "Midnight Purple",
    colors: ["#6c5ce7", "#5f3dc4", "#4b2e83", "#332255"],
    likes: "3.2k",
    time: "24 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Candy Crush",
    colors: ["#ff6b6b", "#4ecdc4", "#45b7d1", "#ff9f43"],
    likes: "2.3k",
    time: "24 days ago",
    darkText: [false, true, true, true]
  },
  {
    name: "Autumn Leaves",
    colors: ["#e17055", "#fdcb6e", "#e17055", "#00b894"],
    likes: "1.7k",
    time: "25 days ago",
    darkText: [false, true, false, true]
  },
  {
    name: "Cyan Sky",
    colors: ["#00cec9", "#00b894", "#0984e3", "#6c5ce7"],
    likes: "2.5k",
    time: "25 days ago",
    darkText: [true, true, false, false]
  },
  {
    name: "Berry Burst",
    colors: ["#6c5ce7", "#a29bfe", "#fd79a8", "#fdcb6e"],
    likes: "1.9k",
    time: "26 days ago",
    darkText: [false, false, false, true]
  },
  {
    name: "Forest Green",
    colors: ["#27ae60", "#2ecc71", "#1abc9c", "#16a085"],
    likes: "1.2k",
    time: "26 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Sunset Orange",
    colors: ["#e17055", "#fdcb6e", "#e17055", "#d63031"],
    likes: "2.8k",
    time: "27 days ago",
    darkText: [false, true, false, false]
  },
  {
    name: "Lavender Mist",
    colors: ["#a29bfe", "#6c5ce7", "#74b9ff", "#0984e3"],
    likes: "1.6k",
    time: "27 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Pistachio Dream",
    colors: ["#55efc4", "#00b894", "#00cec9", "#81ecec"],
    likes: "2.0k",
    time: "28 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Royal Purple",
    colors: ["#6c5ce7", "#5f3dc4", "#4b2e83", "#332255"],
    likes: "3.1k",
    time: "28 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Tropical Teal",
    colors: ["#00b894", "#00cec9", "#55efc4", "#81ecec"],
    likes: "2.4k",
    time: "29 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Coral Pink",
    colors: ["#ff7675", "#fd79a8", "#fdcb6e", "#e17055"],
    likes: "1.8k",
    time: "29 days ago",
    darkText: [false, false, true, false]
  },
  {
    name: "Mint Green",
    colors: ["#55efc4", "#00b894", "#00cec9", "#81ecec"],
    likes: "2.2k",
    time: "30 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Sunset Red",
    colors: ["#d63031", "#e17055", "#fdcb6e", "#e17055"],
    likes: "2.6k",
    time: "30 days ago",
    darkText: [false, false, true, false]
  },
  {
    name: "Ocean Blue",
    colors: ["#0984e3", "#74b9ff", "#00b894", "#00cec9"],
    likes: "2.9k",
    time: "31 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Lavender Purple",
    colors: ["#a29bfe", "#6c5ce7", "#5f3dc4", "#4b2e83"],
    likes: "1.5k",
    time: "31 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Mint Teal",
    colors: ["#55efc4", "#00b894", "#00cec9", "#81ecec"],
    likes: "2.3k",
    time: "32 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Sunset Gold",
    colors: ["#fdcb6e", "#e17055", "#d63031", "#00b894"],
    likes: "2.1k",
    time: "32 days ago",
    darkText: [true, false, false, true]
  },
  {
    name: "Ocean Turquoise",
    colors: ["#00cec9", "#00b894", "#55efc4", "#81ecec"],
    likes: "2.7k",
    time: "33 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Lavender Blue",
    colors: ["#74b9ff", "#0984e3", "#6c5ce7", "#a29bfe"],
    likes: "1.9k",
    time: "33 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Mint Blue",
    colors: ["#55efc4", "#00b894", "#00cec9", "#74b9ff"],
    likes: "2.4k",
    time: "34 days ago",
    darkText: [true, true, true, false]
  },
  {
    name: "Sunset Pink",
    colors: ["#fd79a8", "#fdcb6e", "#e17055", "#d63031"],
    likes: "2.8k",
    time: "34 days ago",
    darkText: [false, true, false, false]
  },
  // Additional 42 palettes
  {
    name: "Ruby Glow",
    colors: ["#cb1c3d", "#e63946", "#f2545b", "#f87060"],
    likes: "2.1k",
    time: "35 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Ocean Depths",
    colors: ["#023047", "#005f73", "#0a9396", "#94d2bd"],
    likes: "2.5k",
    time: "35 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Golden Honey",
    colors: ["#e9c46a", "#f4a261", "#e76f51", "#d62828"],
    likes: "1.8k",
    time: "36 days ago",
    darkText: [true, true, false, false]
  },
  {
    name: "Mint Breeze",
    colors: ["#b7e4c7", "#95d5b2", "#74c69d", "#52b788"],
    likes: "2.3k",
    time: "36 days ago",
    darkText: [true, true, true, false]
  },
  {
    name: "Purple Haze",
    colors: ["#5e548e", "#665a9e", "#7261af", "#7e68c0"],
    likes: "1.9k",
    time: "37 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Coral Bliss",
    colors: ["#ff758f", "#ff8fab", "#ff9fb8", "#ffafc5"],
    likes: "2.4k",
    time: "37 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Forest Night",
    colors: ["#1b4332", "#2d6a4f", "#40916c", "#52b788"],
    likes: "1.6k",
    time: "38 days ago",
    darkText: [false, false, false, true]
  },
  {
    name: "Sunset Blaze",
    colors: ["#ff6b35", "#f7931e", "#ffcc29", "#ffde59"],
    likes: "2.7k",
    time: "38 days ago",
    darkText: [false, true, true, true]
  },
  {
    name: "Lavender Storm",
    colors: ["#9d4edd", "#b16fc9", "#c590b5", "#d9b1a1"],
    likes: "2.0k",
    time: "39 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Mint Chocolate",
    colors: ["#2a9d8f", "#3da99c", "#4fb5a9", "#63c1b6"],
    likes: "1.7k",
    time: "39 days ago",
    darkText: [false, false, false, true]
  },
  {
    name: "Ocean Mist",
    colors: ["#4cc9f0", "#4361ee", "#3a0ca3", "#7209b7"],
    likes: "2.6k",
    time: "40 days ago",
    darkText: [true, false, false, false]
  },
  {
    name: "Berry Crush",
    colors: ["#9d2235", "#b5179e", "#7209b7", "#560bad"],
    likes: "2.2k",
    time: "40 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Peach Sunset",
    colors: ["#ff9e6d", "#ffaf87", "#ffc0a1", "#ffd1bb"],
    likes: "1.9k",
    time: "41 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Mint Fresh",
    colors: ["#80ffdb", "#64dfdf", "#48bfe3", "#5390d9"],
    likes: "2.8k",
    time: "41 days ago",
    darkText: [true, true, true, false]
  },
  {
    name: "Desert Rose",
    colors: ["#e76f51", "#f4a261", "#e9c46a", "#2a9d8f"],
    likes: "1.8k",
    time: "42 days ago",
    darkText: [false, true, true, true]
  },
  {
    name: "Ocean Deep",
    colors: ["#03071e", "#370617", "#6a040f", "#9d0208"],
    likes: "2.4k",
    time: "42 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Lemon Zest",
    colors: ["#e9ff70", "#f0ff47", "#f5ff1f", "#faff00"],
    likes: "2.1k",
    time: "43 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Mint Ice",
    colors: ["#caf0f8", "#ade8f4", "#90e0ef", "#48cae4"],
    likes: "2.3k",
    time: "43 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Coral Sunset",
    colors: ["#ff595e", "#ff924c", "#ffca3a", "#8ac926"],
    likes: "2.6k",
    time: "44 days ago",
    darkText: [false, true, true, true]
  },
  {
    name: "Forest Moss",
    colors: ["#2d6a4f", "#40916c", "#52b788", "#74c69d"],
    likes: "1.5k",
    time: "44 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Sunset Glow",
    colors: ["#ff7b00", "#ff8800", "#ff9500", "#ffa200"],
    likes: "2.7k",
    time: "45 days ago",
    darkText: [false, true, true, true]
  },
  {
    name: "Lavender Mist",
    colors: ["#c77dff", "#b16fc9", "#9b59b6", "#8e44ad"],
    likes: "1.8k",
    time: "45 days ago",
    darkText: [true, false, false, false]
  },
  {
    name: "Ocean Blue",
    colors: ["#0077b6", "#0096c7", "#00b4d8", "#48cae4"],
    likes: "2.9k",
    time: "46 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Berry Smooth",
    colors: ["#7209b7", "#560bad", "#480ca8", "#3a0ca3"],
    likes: "2.1k",
    time: "46 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Mint Green",
    colors: ["#55efc4", "#00b894", "#00cec9", "#81ecec"],
    likes: "2.2k",
    time: "47 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Sunset Red",
    colors: ["#d63031", "#e17055", "#fdcb6e", "#e17055"],
    likes: "2.6k",
    time: "47 days ago",
    darkText: [false, false, true, false]
  },
  {
    name: "Coral Reef",
    colors: ["#ff6b6b", "#4ecdc4", "#45b7d1", "#96ceb4"],
    likes: "2.3k",
    time: "48 days ago",
    darkText: [false, true, true, true]
  },
  {
    name: "Lavender Fields",
    colors: ["#8a4fff", "#b19cd9", "#d8bfd8", "#e6e6fa"],
    likes: "1.7k",
    time: "48 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Mint Chocolate",
    colors: ["#2ecc71", "#27ae60", "#e67e22", "#d35400"],
    likes: "1.9k",
    time: "49 days ago",
    darkText: [false, false, true, false]
  },
  {
    name: "Ocean Breeze",
    colors: ["#00cec9", "#00b894", "#0984e3", "#00cec9"],
    likes: "2.1k",
    time: "49 days ago",
    darkText: [true, true, false, true]
  },
  {
    name: "Lemon Lime",
    colors: ["#f1c40f", "#2ecc71", "#f39c12", "#e67e22"],
    likes: "1.4k",
    time: "50 days ago",
    darkText: [true, false, true, true]
  },
  {
    name: "Midnight Purple",
    colors: ["#6c5ce7", "#5f3dc4", "#4b2e83", "#332255"],
    likes: "3.2k",
    time: "50 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Candy Crush",
    colors: ["#ff6b6b", "#4ecdc4", "#45b7d1", "#ff9f43"],
    likes: "2.3k",
    time: "51 days ago",
    darkText: [false, true, true, true]
  },
  {
    name: "Autumn Leaves",
    colors: ["#e17055", "#fdcb6e", "#e17055", "#00b894"],
    likes: "1.7k",
    time: "51 days ago",
    darkText: [false, true, false, true]
  },
  {
    name: "Cyan Sky",
    colors: ["#00cec9", "#00b894", "#0984e3", "#6c5ce7"],
    likes: "2.5k",
    time: "52 days ago",
    darkText: [true, true, false, false]
  },
  {
    name: "Berry Burst",
    colors: ["#6c5ce7", "#a29bfe", "#fd79a8", "#fdcb6e"],
    likes: "1.9k",
    time: "52 days ago",
    darkText: [false, false, false, true]
  },
  {
    name: "Forest Green",
    colors: ["#27ae60", "#2ecc71", "#1abc9c", "#16a085"],
    likes: "1.2k",
    time: "53 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Sunset Orange",
    colors: ["#e17055", "#fdcb6e", "#e17055", "#d63031"],
    likes: "2.8k",
    time: "53 days ago",
    darkText: [false, true, false, false]
  },
  {
    name: "Lavender Mist",
    colors: ["#a29bfe", "#6c5ce7", "#74b9ff", "#0984e3"],
    likes: "1.6k",
    time: "54 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Pistachio Dream",
    colors: ["#55efc4", "#00b894", "#00cec9", "#81ecec"],
    likes: "2.0k",
    time: "54 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Royal Purple",
    colors: ["#6c5ce7", "#5f3dc4", "#4b2e83", "#332255"],
    likes: "3.1k",
    time: "55 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Tropical Teal",
    colors: ["#00b894", "#00cec9", "#55efc4", "#81ecec"],
    likes: "2.4k",
    time: "55 days ago",
    darkText: [true, true, true, true]
  },
  // Additional 50 palettes
  {
    name: "Crimson Fire",
    colors: ["#660000", "#990000", "#cc0000", "#ff0000"],
    likes: "2.7k",
    time: "56 days ago",
    darkText: [false, false, false, true]
  },
  {
    name: "Ocean Waves",
    colors: ["#001219", "#005f73", "#0a9396", "#94d2bd"],
    likes: "2.9k",
    time: "56 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Golden Sunset",
    colors: ["#ffb703", "#fb8500", "#ff6b00", "#ff4700"],
    likes: "2.5k",
    time: "57 days ago",
    darkText: [true, false, false, false]
  },
  {
    name: "Mint Garden",
    colors: ["#9ef01a", "#70e000", "#38b000", "#007200"],
    likes: "2.1k",
    time: "57 days ago",
    darkText: [true, true, false, false]
  },
  {
    name: "Purple Rain",
    colors: ["#5e35b1", "#7e57c2", "#9575cd", "#b39ddb"],
    likes: "2.3k",
    time: "58 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Coral Dreams",
    colors: ["#ff758f", "#ff8fab", "#ff9fb8", "#ffafc5"],
    likes: "1.9k",
    time: "58 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Forest Twilight",
    colors: ["#1b4332", "#2d6a4f", "#40916c", "#52b788"],
    likes: "1.8k",
    time: "59 days ago",
    darkText: [false, false, false, true]
  },
  {
    name: "Sunset Horizon",
    colors: ["#ff6b35", "#f7931e", "#ffcc29", "#ffde59"],
    likes: "2.8k",
    time: "59 days ago",
    darkText: [false, true, true, true]
  },
  {
    name: "Lavender Storm",
    colors: ["#9d4edd", "#b16fc9", "#c590b5", "#d9b1a1"],
    likes: "2.2k",
    time: "60 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Mint Chocolate",
    colors: ["#2a9d8f", "#3da99c", "#4fb5a9", "#63c1b6"],
    likes: "1.7k",
    time: "60 days ago",
    darkText: [false, false, false, true]
  },
  {
    name: "Ocean Breeze",
    colors: ["#4cc9f0", "#4361ee", "#3a0ca3", "#7209b7"],
    likes: "2.6k",
    time: "61 days ago",
    darkText: [true, false, false, false]
  },
  {
    name: "Berry Crush",
    colors: ["#9d2235", "#b5179e", "#7209b7", "#560bad"],
    likes: "2.4k",
    time: "61 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Peach Cream",
    colors: ["#ff9e6d", "#ffaf87", "#ffc0a1", "#ffd1bb"],
    likes: "2.0k",
    time: "62 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Mint Fresh",
    colors: ["#80ffdb", "#64dfdf", "#48bfe3", "#5390d9"],
    likes: "2.9k",
    time: "62 days ago",
    darkText: [true, true, true, false]
  },
  {
    name: "Desert Sand",
    colors: ["#e76f51", "#f4a261", "#e9c46a", "#2a9d8f"],
    likes: "1.9k",
    time: "63 days ago",
    darkText: [false, true, true, true]
  },
  {
    name: "Ocean Deep",
    colors: ["#03071e", "#370617", "#6a040f", "#9d0208"],
    likes: "2.5k",
    time: "63 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Lemon Zest",
    colors: ["#e9ff70", "#f0ff47", "#f5ff1f", "#faff00"],
    likes: "2.3k",
    time: "64 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Mint Ice",
    colors: ["#caf0f8", "#ade8f4", "#90e0ef", "#48cae4"],
    likes: "2.4k",
    time: "64 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Coral Sunset",
    colors: ["#ff595e", "#ff924c", "#ffca3a", "#8ac926"],
    likes: "2.7k",
    time: "65 days ago",
    darkText: [false, true, true, true]
  },
  {
    name: "Forest Moss",
    colors: ["#2d6a4f", "#40916c", "#52b788", "#74c69d"],
    likes: "1.6k",
    time: "65 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Sunset Glow",
    colors: ["#ff7b00", "#ff8800", "#ff9500", "#ffa200"],
    likes: "2.8k",
    time: "66 days ago",
    darkText: [false, true, true, true]
  },
  {
    name: "Lavender Mist",
    colors: ["#c77dff", "#b16fc9", "#9b59b6", "#8e44ad"],
    likes: "1.9k",
    time: "66 days ago",
    darkText: [true, false, false, false]
  },
  {
    name: "Ocean Blue",
    colors: ["#0077b6", "#0096c7", "#00b4d8", "#48cae4"],
    likes: "3.0k",
    time: "67 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Berry Smooth",
    colors: ["#7209b7", "#560bad", "#480ca8", "#3a0ca3"],
    likes: "2.2k",
    time: "67 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Mint Green",
    colors: ["#55efc4", "#00b894", "#00cec9", "#81ecec"],
    likes: "2.3k",
    time: "68 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Sunset Red",
    colors: ["#d63031", "#e17055", "#fdcb6e", "#e17055"],
    likes: "2.7k",
    time: "68 days ago",
    darkText: [false, false, true, false]
  },
  {
    name: "Coral Reef",
    colors: ["#ff6b6b", "#4ecdc4", "#45b7d1", "#96ceb4"],
    likes: "2.4k",
    time: "69 days ago",
    darkText: [false, true, true, true]
  },
  {
    name: "Lavender Fields",
    colors: ["#8a4fff", "#b19cd9", "#d8bfd8", "#e6e6fa"],
    likes: "1.8k",
    time: "69 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Mint Chocolate",
    colors: ["#2ecc71", "#27ae60", "#e67e22", "#d35400"],
    likes: "2.0k",
    time: "70 days ago",
    darkText: [false, false, true, false]
  },
  {
    name: "Ocean Breeze",
    colors: ["#00cec9", "#00b894", "#0984e3", "#00cec9"],
    likes: "2.2k",
    time: "70 days ago",
    darkText: [true, true, false, true]
  },
  {
    name: "Lemon Lime",
    colors: ["#f1c40f", "#2ecc71", "#f39c12", "#e67e22"],
    likes: "1.5k",
    time: "71 days ago",
    darkText: [true, false, true, true]
  },
  {
    name: "Midnight Purple",
    colors: ["#6c5ce7", "#5f3dc4", "#4b2e83", "#332255"],
    likes: "3.3k",
    time: "71 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Candy Crush",
    colors: ["#ff6b6b", "#4ecdc4", "#45b7d1", "#ff9f43"],
    likes: "2.4k",
    time: "72 days ago",
    darkText: [false, true, true, true]
  },
  {
    name: "Autumn Leaves",
    colors: ["#e17055", "#fdcb6e", "#e17055", "#00b894"],
    likes: "1.8k",
    time: "72 days ago",
    darkText: [false, true, false, true]
  },
  {
    name: "Cyan Sky",
    colors: ["#00cec9", "#00b894", "#0984e3", "#6c5ce7"],
    likes: "2.6k",
    time: "73 days ago",
    darkText: [true, true, false, false]
  },
  {
    name: "Berry Burst",
    colors: ["#6c5ce7", "#a29bfe", "#fd79a8", "#fdcb6e"],
    likes: "2.0k",
    time: "73 days ago",
    darkText: [false, false, false, true]
  },
  {
    name: "Forest Green",
    colors: ["#27ae60", "#2ecc71", "#1abc9c", "#16a085"],
    likes: "1.3k",
    time: "74 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Sunset Orange",
    colors: ["#e17055", "#fdcb6e", "#e17055", "#d63031"],
    likes: "2.9k",
    time: "74 days ago",
    darkText: [false, true, false, false]
  },
  {
    name: "Lavender Mist",
    colors: ["#a29bfe", "#6c5ce7", "#74b9ff", "#0984e3"],
    likes: "1.7k",
    time: "75 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Pistachio Dream",
    colors: ["#55efc4", "#00b894", "#00cec9", "#81ecec"],
    likes: "2.1k",
    time: "75 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Royal Purple",
    colors: ["#6c5ce7", "#5f3dc4", "#4b2e83", "#332255"],
    likes: "3.2k",
    time: "76 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Tropical Teal",
    colors: ["#00b894", "#00cec9", "#55efc4", "#81ecec"],
    likes: "2.5k",
    time: "76 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Coral Pink",
    colors: ["#ff7675", "#fd79a8", "#fdcb6e", "#e17055"],
    likes: "1.9k",
    time: "77 days ago",
    darkText: [false, false, true, false]
  },
  {
    name: "Mint Green",
    colors: ["#55efc4", "#00b894", "#00cec9", "#81ecec"],
    likes: "2.3k",
    time: "77 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Sunset Red",
    colors: ["#d63031", "#e17055", "#fdcb6e", "#e17055"],
    likes: "2.7k",
    time: "78 days ago",
    darkText: [false, false, true, false]
  },
  {
    name: "Ocean Blue",
    colors: ["#0984e3", "#74b9ff", "#00b894", "#00cec9"],
    likes: "3.0k",
    time: "78 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Lavender Purple",
    colors: ["#a29bfe", "#6c5ce7", "#5f3dc4", "#4b2e83"],
    likes: "1.6k",
    time: "79 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Mint Teal",
    colors: ["#55efc4", "#00b894", "#00cec9", "#81ecec"],
    likes: "2.4k",
    time: "79 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Sunset Gold",
    colors: ["#fdcb6e", "#e17055", "#d63031", "#00b894"],
    likes: "2.2k",
    time: "80 days ago",
    darkText: [true, false, false, true]
  },
  // Additional 30 palettes
  {
    name: "Ruby Red",
    colors: ["#8b0000", "#a52a2a", "#b22222", "#dc143c"],
    likes: "2.5k",
    time: "81 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Ocean Depths",
    colors: ["#001f3f", "#0074d9", "#39cccc", "#2ecc40"],
    likes: "2.8k",
    time: "81 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Golden Hour",
    colors: ["#ffd700", "#ffed4e", "#fff350", "#fffa00"],
    likes: "2.3k",
    time: "82 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Mint Garden",
    colors: ["#98ff98", "#77dd77", "#5fdf5f", "#44cc44"],
    likes: "2.0k",
    time: "82 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Purple Haze",
    colors: ["#6a0dad", "#7b1fa2", "#8e24aa", "#9c27b0"],
    likes: "2.1k",
    time: "83 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Coral Dreams",
    colors: ["#ff6b6b", "#ff8e8e", "#ffb1b1", "#ffd4d4"],
    likes: "1.9k",
    time: "83 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Forest Twilight",
    colors: ["#013220", "#024d30", "#036640", "#048050"],
    likes: "1.7k",
    time: "84 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Sunset Horizon",
    colors: ["#ff4500", "#ff6347", "#ff7f50", "#ff8c69"],
    likes: "2.6k",
    time: "84 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Lavender Storm",
    colors: ["#966fd6", "#a47ae2", "#b287ee", "#c094fa"],
    likes: "2.2k",
    time: "85 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Mint Chocolate",
    colors: ["#3eb489", "#4caf50", "#8bc34a", "#cddc39"],
    likes: "1.8k",
    time: "85 days ago",
    darkText: [false, true, true, true]
  },
  {
    name: "Ocean Breeze",
    colors: ["#00bcd4", "#26c6da", "#4dd0e1", "#80deea"],
    likes: "2.4k",
    time: "86 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Berry Crush",
    colors: ["#8b008b", "#9932cc", "#ba55d3", "#d8bfd8"],
    likes: "2.3k",
    time: "86 days ago",
    darkText: [false, false, false, true]
  },
  {
    name: "Peach Cream",
    colors: ["#ffdab9", "#ffdead", "#ffe4b5", "#ffebcd"],
    likes: "2.0k",
    time: "87 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Mint Fresh",
    colors: ["#aaf0d1", "#bdfcc9", "#d0f8ce", "#e3fde8"],
    likes: "2.7k",
    time: "87 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Desert Sand",
    colors: ["#deb887", "#f4a460", "#f5deb3", "#fdf5e6"],
    likes: "1.9k",
    time: "88 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Ocean Deep",
    colors: ["#000080", "#0000cd", "#191970", "#4169e1"],
    likes: "2.5k",
    time: "88 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Lemon Zest",
    colors: ["#fff44f", "#fffd00", "#ffff00", "#ffff33"],
    likes: "2.2k",
    time: "89 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Mint Ice",
    colors: ["#e0ffff", "#f0ffff", "#f5fffa", "#f0fff0"],
    likes: "2.1k",
    time: "89 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Coral Sunset",
    colors: ["#ff6347", "#ff7f50", "#ff8c69", "#ffa07a"],
    likes: "2.4k",
    time: "90 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Forest Moss",
    colors: ["#228b22", "#32cd32", "#7cfc00", "#7fff00"],
    likes: "1.6k",
    time: "90 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Sunset Glow",
    colors: ["#ff4500", "#ff6347", "#ff7f50", "#ff8c69"],
    likes: "2.6k",
    time: "91 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Lavender Mist",
    colors: ["#e6e6fa", "#d8bfd8", "#dda0dd", "#ee82ee"],
    likes: "1.9k",
    time: "91 days ago",
    darkText: [true, true, true, false]
  },
  {
    name: "Ocean Blue",
    colors: ["#0000ff", "#0000cd", "#191970", "#4169e1"],
    likes: "2.8k",
    time: "92 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Berry Smooth",
    colors: ["#8b008b", "#9932cc", "#ba55d3", "#d8bfd8"],
    likes: "2.1k",
    time: "92 days ago",
    darkText: [false, false, false, true]
  },
  {
    name: "Mint Green",
    colors: ["#98ff98", "#77dd77", "#5fdf5f", "#44cc44"],
    likes: "2.2k",
    time: "93 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Sunset Red",
    colors: ["#dc143c", "#b22222", "#8b0000", "#a52a2a"],
    likes: "2.5k",
    time: "93 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Coral Reef",
    colors: ["#ff6b6b", "#ff8e8e", "#ffb1b1", "#ffd4d4"],
    likes: "2.3k",
    time: "94 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Lavender Fields",
    colors: ["#966fd6", "#a47ae2", "#b287ee", "#c094fa"],
    likes: "1.8k",
    time: "94 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Mint Chocolate",
    colors: ["#3eb489", "#4caf50", "#8bc34a", "#cddc39"],
    likes: "1.9k",
    time: "95 days ago",
    darkText: [false, true, true, true]
  },
  {
    name: "Ocean Breeze",
    colors: ["#00bcd4", "#26c6da", "#4dd0e1", "#80deea"],
    likes: "2.2k",
    time: "95 days ago",
    darkText: [true, true, true, true]
  },
  // Additional 70 palettes
  {
    name: "Crimson Tide",
    colors: ["#770001", "#990002", "#bb0003", "#dd0004"],
    likes: "2.8k",
    time: "96 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Azure Skies",
    colors: ["#001f3f", "#0074d9", "#39cccc", "#7fdbff"],
    likes: "2.6k",
    time: "96 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Golden Wheat",
    colors: ["#ffd700", "#ffcc00", "#ffbf00", "#ffaf00"],
    likes: "2.4k",
    time: "97 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Mint Leaf",
    colors: ["#00ff9d", "#00ee8d", "#00dd7d", "#00cc6d"],
    likes: "2.1k",
    time: "97 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Amethyst Gem",
    colors: ["#9932cc", "#a040d0", "#a74ee4", "#af5cf8"],
    likes: "2.3k",
    time: "98 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Salmon Splash",
    colors: ["#ff91a4", "#ff9faf", "#ffaabb", "#ffb5c5"],
    likes: "1.9k",
    time: "98 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Olive Branch",
    colors: ["#326020", "#407828", "#4e9032", "#5ca83c"],
    likes: "1.7k",
    time: "99 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Tangerine Dream",
    colors: ["#ff8800", "#ff9900", "#ffaa00", "#ffbb00"],
    likes: "2.5k",
    time: "99 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Periwinkle",
    colors: ["#8a8de6", "#9797e6", "#a4a4e6", "#b1b1e6"],
    likes: "2.0k",
    time: "100 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Sage Green",
    colors: ["#87ae73", "#94b880", "#a1c28d", "#aecb9a"],
    likes: "1.8k",
    time: "100 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Coral Reef",
    colors: ["#ff7f50", "#ff8c5a", "#ff9964", "#ffa66e"],
    likes: "2.2k",
    time: "101 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Plum Wine",
    colors: ["#580f41", "#6a1b57", "#7c296d", "#8e3783"],
    likes: "2.4k",
    time: "101 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Sky Blue",
    colors: ["#87ceeb", "#93d2ee", "#9fd8f1", "#abeef4"],
    likes: "2.1k",
    time: "102 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Cinnamon Spice",
    colors: ["#d2691e", "#d97a3a", "#e08b56", "#e79c72"],
    likes: "1.9k",
    time: "102 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Teal Ocean",
    colors: ["#008080", "#009090", "#00a0a0", "#00b0b0"],
    likes: "2.6k",
    time: "103 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Lilac Mist",
    colors: ["#c8a2c8", "#d0acd0", "#d8b6d8", "#e0c0e0"],
    likes: "2.0k",
    time: "103 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Burnt Orange",
    colors: ["#cc5500", "#dd6600", "#ee7700", "#ff8800"],
    likes: "2.3k",
    time: "104 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Mint Julep",
    colors: ["#98ffbc", "#a8ffc6", "#b8ffd0", "#c8ffda"],
    likes: "2.2k",
    time: "104 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Mulberry",
    colors: ["#c54b8c", "#cd5b96", "#d56ba0", "#dd7bac"],
    likes: "1.8k",
    time: "105 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Cobalt Blue",
    colors: ["#0047ab", "#0057bb", "#0067cb", "#0077db"],
    likes: "2.5k",
    time: "105 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Peach Fuzz",
    colors: ["#ffccbc", "#ffddb4", "#ffedb2", "#fffdc0"],
    likes: "2.1k",
    time: "106 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Forest Canopy",
    colors: ["#228b22", "#329b32", "#42ab42", "#52bb52"],
    likes: "1.9k",
    time: "106 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Sunset Coral",
    colors: ["#ff6b6b", "#ff7b7b", "#ff8b8b", "#ff9b9b"],
    likes: "2.4k",
    time: "107 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Lavender Field",
    colors: ["#e6e6fa", "#eaeaf9", "#efeff8", "#f4f4f7"],
    likes: "2.0k",
    time: "107 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Ruby Glow",
    colors: ["#e0115f", "#f0226f", "#ff337f", "#ff448f"],
    likes: "2.6k",
    time: "108 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Ocean Wave",
    colors: ["#0077be", "#0088ce", "#0099de", "#00aaee"],
    likes: "2.3k",
    time: "108 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Honey Dew",
    colors: ["#f0fff0", "#f2fff2", "#f4fff4", "#f6fff6"],
    likes: "1.8k",
    time: "109 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Grape Purple",
    colors: ["#6a0dad", "#7a1dbd", "#8a2ecd", "#9a3ede"],
    likes: "2.2k",
    time: "109 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Coral Blush",
    colors: ["#ff85a2", "#ff95ad", "#ffa5b8", "#ffb5c3"],
    likes: "2.0k",
    time: "110 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Mint Chip",
    colors: ["#3eb489", "#4ebd94", "#5ec69f", "#6ecfaa"],
    likes: "2.1k",
    time: "110 days ago",
    darkText: [false, true, true, true]
  },
  {
    name: "Turquoise",
    colors: ["#30d5c8", "#40dfd2", "#50e9dc", "#60f3e6"],
    likes: "2.4k",
    time: "111 days ago",
    darkText: [false, true, true, true]
  },
  {
    name: "Sunset Orange",
    colors: ["#ff4500", "#ff5510", "#ff6520", "#ff7530"],
    likes: "2.7k",
    time: "111 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Lavender Mist",
    colors: ["#e0b0ff", "#e3b8ff", "#e6c0ff", "#e9c8ff"],
    likes: "1.9k",
    time: "112 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Forest Green",
    colors: ["#228b22", "#329b32", "#42ab42", "#52bb52"],
    likes: "1.7k",
    time: "112 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Sunset Pink",
    colors: ["#ff6b6b", "#ff7b7b", "#ff8b8b", "#ff9b9b"],
    likes: "2.3k",
    time: "113 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Ocean Breeze",
    colors: ["#89cff0", "#99d9f0", "#a9e3f0", "#b9edf0"],
    likes: "2.2k",
    time: "113 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Berry Crush",
    colors: ["#9b42f0", "#a552f2", "#af62f4", "#b972f6"],
    likes: "2.5k",
    time: "114 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Goldenrod",
    colors: ["#eee8aa", "#f0eaae", "#f2ecb2", "#f4eeb6"],
    likes: "2.0k",
    time: "114 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Mint Cocoa",
    colors: ["#98ffbc", "#a8ffc6", "#b8ffd0", "#c8ffda"],
    likes: "2.1k",
    time: "115 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Coral Sunset",
    colors: ["#ff7f50", "#ff8c5a", "#ff9964", "#ffa66e"],
    likes: "2.4k",
    time: "115 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Forest Moss",
    colors: ["#3d5a3c", "#4d6a4c", "#5d7a5c", "#6d8a6c"],
    likes: "1.8k",
    time: "116 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Sunset Glow",
    colors: ["#ff7b00", "#ff8800", "#ff9500", "#ffa200"],
    likes: "2.6k",
    time: "116 days ago",
    darkText: [false, true, true, true]
  },
  {
    name: "Lavender Purple",
    colors: ["#9370db", "#9d7adb", "#a78adb", "#b19adb"],
    likes: "2.1k",
    time: "117 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Ocean Blue",
    colors: ["#0077be", "#0088ce", "#0099de", "#00aaee"],
    likes: "2.7k",
    time: "117 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Berry Smooth",
    colors: ["#7209b7", "#8219c7", "#9229d7", "#a239e7"],
    likes: "2.3k",
    time: "118 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Mint Green",
    colors: ["#55efc4", "#65f0c9", "#75f1ce", "#85f2d3"],
    likes: "2.2k",
    time: "118 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Sunset Red",
    colors: ["#d63031", "#e64041", "#f65051", "#ff6061"],
    likes: "2.5k",
    time: "119 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Coral Reef",
    colors: ["#ff6b6b", "#ff7b7b", "#ff8b8b", "#ff9b9b"],
    likes: "2.4k",
    time: "119 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Lavender Fields",
    colors: ["#8a4fff", "#9a5fff", "#aa6fff", "#ba7fff"],
    likes: "2.0k",
    time: "120 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Mint Chocolate",
    colors: ["#2ecc71", "#3ecc81", "#4edc91", "#5edca1"],
    likes: "2.1k",
    time: "120 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Ocean Breeze",
    colors: ["#00cec9", "#10dec9", "#20eec9", "#30fec9"],
    likes: "2.3k",
    time: "121 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Lemon Lime",
    colors: ["#f1c40f", "#f2d41f", "#f3e42f", "#f4f43f"],
    likes: "1.9k",
    time: "121 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Midnight Purple",
    colors: ["#6c5ce7", "#7c6ce7", "#8c7ce7", "#9c8de7"],
    likes: "2.8k",
    time: "122 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Candy Crush",
    colors: ["#ff6b6b", "#4ecdc4", "#45b7d1", "#ff9f43"],
    likes: "2.4k",
    time: "122 days ago",
    darkText: [false, true, true, true]
  },
  {
    name: "Autumn Leaves",
    colors: ["#e17055", "#f18065", "#ff9075", "#ffa085"],
    likes: "2.0k",
    time: "123 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Cyan Sky",
    colors: ["#00cec9", "#10dec9", "#20eec9", "#30fec9"],
    likes: "2.6k",
    time: "123 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Berry Burst",
    colors: ["#6c5ce7", "#7c6ce7", "#8c7ce7", "#9c8de7"],
    likes: "2.2k",
    time: "124 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Forest Green",
    colors: ["#27ae60", "#37be70", "#47ce80", "#57de90"],
    likes: "1.8k",
    time: "124 days ago",
    darkText: [false, false, false, true]
  },
  {
    name: "Sunset Orange",
    colors: ["#e17055", "#f18065", "#ff9075", "#ffa085"],
    likes: "2.7k",
    time: "125 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Lavender Mist",
    colors: ["#a29bfe", "#b2abfe", "#c2bbfe", "#d2cbfe"],
    likes: "2.0k",
    time: "125 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Pistachio Dream",
    colors: ["#55efc4", "#65f0c9", "#75f1ce", "#85f2d3"],
    likes: "2.1k",
    time: "126 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Royal Purple",
    colors: ["#6c5ce7", "#7c6ce7", "#8c7ce7", "#9c8de7"],
    likes: "2.9k",
    time: "126 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Tropical Teal",
    colors: ["#00b894", "#10c8a4", "#20d8b4", "#30e8c4"],
    likes: "2.5k",
    time: "127 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Coral Pink",
    colors: ["#ff7675", "#ff8685", "#ff9695", "#ffa6a5"],
    likes: "2.3k",
    time: "127 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Mint Blue",
    colors: ["#55efc4", "#65f0c9", "#75f1ce", "#85f2d3"],
    likes: "2.2k",
    time: "128 days ago",
    darkText: [true, true, true, true]
  },
  // Additional 100 palettes
  {
    name: "Crimson Sunset",
    colors: ["#7f0000", "#990000", "#b30000", "#cc0000"],
    likes: "2.9k",
    time: "129 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Azure Depth",
    colors: ["#001f3f", "#003366", "#004785", "#005a9e"],
    likes: "2.7k",
    time: "129 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Golden Amber",
    colors: ["#ffbf00", "#ffcc00", "#ffd900", "#ffe600"],
    likes: "2.5k",
    time: "130 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Mint Glacier",
    colors: ["#98ffbc", "#a8ffc6", "#b8ffd0", "#c8ffda"],
    likes: "2.2k",
    time: "130 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Amethyst Twilight",
    colors: ["#9932cc", "#a942dc", "#b952ec", "#c962fc"],
    likes: "2.4k",
    time: "131 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Salmon Dawn",
    colors: ["#ff91a4", "#ff9faf", "#ffaabb", "#ffb5c5"],
    likes: "2.0k",
    time: "131 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Olive Grove",
    colors: ["#326020", "#407828", "#4e9032", "#5ca83c"],
    likes: "1.8k",
    time: "132 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Tangerine Blast",
    colors: ["#ff8800", "#ff9900", "#ffaa00", "#ffbb00"],
    likes: "2.6k",
    time: "132 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Periwinkle Sky",
    colors: ["#8a8de6", "#9797e6", "#a4a4e6", "#b1b1e6"],
    likes: "2.1k",
    time: "133 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Sage Harmony",
    colors: ["#87ae73", "#94b880", "#a1c28d", "#aecb9a"],
    likes: "1.9k",
    time: "133 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Coral Cascade",
    colors: ["#ff7f50", "#ff8c5a", "#ff9964", "#ffa66e"],
    likes: "2.3k",
    time: "134 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Plum Royale",
    colors: ["#580f41", "#6a1b57", "#7c296d", "#8e3783"],
    likes: "2.5k",
    time: "134 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Sky Canvas",
    colors: ["#87ceeb", "#93d2ee", "#9fd8f1", "#abeef4"],
    likes: "2.2k",
    time: "135 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Cinnamon Glow",
    colors: ["#d2691e", "#d97a3a", "#e08b56", "#e79c72"],
    likes: "2.0k",
    time: "135 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Teal Stream",
    colors: ["#008080", "#009090", "#00a0a0", "#00b0b0"],
    likes: "2.7k",
    time: "136 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Lilac Whisper",
    colors: ["#c8a2c8", "#d0acd0", "#d8b6d8", "#e0c0e0"],
    likes: "2.1k",
    time: "136 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Burnt Sienna",
    colors: ["#cc5500", "#dd6600", "#ee7700", "#ff8800"],
    likes: "2.4k",
    time: "137 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Mint Breeze",
    colors: ["#98ffbc", "#a8ffc6", "#b8ffd0", "#c8ffda"],
    likes: "2.3k",
    time: "137 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Mulberry Mist",
    colors: ["#c54b8c", "#cd5b96", "#d56ba0", "#dd7bac"],
    likes: "1.9k",
    time: "138 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Cobalt Night",
    colors: ["#0047ab", "#0057bb", "#0067cb", "#0077db"],
    likes: "2.6k",
    time: "138 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Peach Bloom",
    colors: ["#ffccbc", "#ffddb4", "#ffedb2", "#fffdc0"],
    likes: "2.2k",
    time: "139 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Forest Edge",
    colors: ["#228b22", "#329b32", "#42ab42", "#52bb52"],
    likes: "2.0k",
    time: "139 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Sunset Radiance",
    colors: ["#ff6b6b", "#ff7b7b", "#ff8b8b", "#ff9b9b"],
    likes: "2.5k",
    time: "140 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Lavender Serenity",
    colors: ["#e6e6fa", "#eaeaf9", "#efeff8", "#f4f4f7"],
    likes: "2.1k",
    time: "140 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Ruby Brilliance",
    colors: ["#e0115f", "#f0226f", "#ff337f", "#ff448f"],
    likes: "2.7k",
    time: "141 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Ocean Tidal",
    colors: ["#0077be", "#0088ce", "#0099de", "#00aaee"],
    likes: "2.4k",
    time: "141 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Honey Dew",
    colors: ["#f0fff0", "#f2fff2", "#f4fff4", "#f6fff6"],
    likes: "1.9k",
    time: "142 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Grape Essence",
    colors: ["#6a0dad", "#7a1dbd", "#8a2ecd", "#9a3ede"],
    likes: "2.3k",
    time: "142 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Coral Embrace",
    colors: ["#ff85a2", "#ff95ad", "#ffa5b8", "#ffb5c3"],
    likes: "2.1k",
    time: "143 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Mint Fusion",
    colors: ["#3eb489", "#4ebd94", "#5ec69f", "#6ecfaa"],
    likes: "2.2k",
    time: "143 days ago",
    darkText: [false, true, true, true]
  },
  {
    name: "Turquoise Flow",
    colors: ["#30d5c8", "#40dfd2", "#50e9dc", "#60f3e6"],
    likes: "2.5k",
    time: "144 days ago",
    darkText: [false, true, true, true]
  },
  {
    name: "Sunset Flame",
    colors: ["#ff4500", "#ff5510", "#ff6520", "#ff7530"],
    likes: "2.8k",
    time: "144 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Lavender Cloud",
    colors: ["#e0b0ff", "#e3b8ff", "#e6c0ff", "#e9c8ff"],
    likes: "2.0k",
    time: "145 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Forest Canopy",
    colors: ["#228b22", "#329b32", "#42ab42", "#52bb52"],
    likes: "1.8k",
    time: "145 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Sunset Blush",
    colors: ["#ff6b6b", "#ff7b7b", "#ff8b8b", "#ff9b9b"],
    likes: "2.4k",
    time: "146 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Ocean Mist",
    colors: ["#89cff0", "#99d9f0", "#a9e3f0", "#b9edf0"],
    likes: "2.3k",
    time: "146 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Berry Essence",
    colors: ["#9b42f0", "#a552f2", "#af62f4", "#b972f6"],
    likes: "2.6k",
    time: "147 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Golden Wheat",
    colors: ["#eee8aa", "#f0eaae", "#f2ecb2", "#f4eeb6"],
    likes: "2.1k",
    time: "147 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Mint Chill",
    colors: ["#98ffbc", "#a8ffc6", "#b8ffd0", "#c8ffda"],
    likes: "2.2k",
    time: "148 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Coral Glow",
    colors: ["#ff7f50", "#ff8c5a", "#ff9964", "#ffa66e"],
    likes: "2.5k",
    time: "148 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Forest Path",
    colors: ["#3d5a3c", "#4d6a4c", "#5d7a5c", "#6d8a6c"],
    likes: "1.9k",
    time: "149 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Sunset Ray",
    colors: ["#ff7b00", "#ff8800", "#ff9500", "#ffa200"],
    likes: "2.7k",
    time: "149 days ago",
    darkText: [false, true, true, true]
  },
  {
    name: "Lavender Dream",
    colors: ["#9370db", "#9d7adb", "#a78adb", "#b19adb"],
    likes: "2.2k",
    time: "150 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Ocean Depth",
    colors: ["#0077be", "#0088ce", "#0099de", "#00aaee"],
    likes: "2.8k",
    time: "150 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Berry Crush",
    colors: ["#7209b7", "#8219c7", "#9229d7", "#a239e7"],
    likes: "2.4k",
    time: "151 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Mint Splash",
    colors: ["#55efc4", "#65f0c9", "#75f1ce", "#85f2d3"],
    likes: "2.3k",
    time: "151 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Sunset Ember",
    colors: ["#d63031", "#e64041", "#f65051", "#ff6061"],
    likes: "2.6k",
    time: "152 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Coral Splash",
    colors: ["#ff6b6b", "#ff7b7b", "#ff8b8b", "#ff9b9b"],
    likes: "2.5k",
    time: "152 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Lavender Bloom",
    colors: ["#8a4fff", "#9a5fff", "#aa6fff", "#ba7fff"],
    likes: "2.1k",
    time: "153 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Mint Fizz",
    colors: ["#2ecc71", "#3ecc81", "#4edc91", "#5edca1"],
    likes: "2.2k",
    time: "153 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Ocean Foam",
    colors: ["#00cec9", "#10dec9", "#20eec9", "#30fec9"],
    likes: "2.4k",
    time: "154 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Lemon Zing",
    colors: ["#f1c40f", "#f2d41f", "#f3e42f", "#f4f43f"],
    likes: "2.0k",
    time: "154 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Midnight Shade",
    colors: ["#6c5ce7", "#7c6ce7", "#8c7ce7", "#9c8de7"],
    likes: "2.9k",
    time: "155 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Candy Mix",
    colors: ["#ff6b6b", "#4ecdc4", "#45b7d1", "#ff9f43"],
    likes: "2.5k",
    time: "155 days ago",
    darkText: [false, true, true, true]
  },
  {
    name: "Autumn Warmth",
    colors: ["#e17055", "#f18065", "#ff9075", "#ffa085"],
    likes: "2.1k",
    time: "156 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Cyan Flow",
    colors: ["#00cec9", "#10dec9", "#20eec9", "#30fec9"],
    likes: "2.7k",
    time: "156 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Berry Pop",
    colors: ["#6c5ce7", "#7c6ce7", "#8c7ce7", "#9c8de7"],
    likes: "2.3k",
    time: "157 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Forest Shade",
    colors: ["#27ae60", "#37be70", "#47ce80", "#57de90"],
    likes: "1.9k",
    time: "157 days ago",
    darkText: [false, false, false, true]
  },
  {
    name: "Sunset Warmth",
    colors: ["#e17055", "#f18065", "#ff9075", "#ffa085"],
    likes: "2.8k",
    time: "158 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Lavender Mist",
    colors: ["#a29bfe", "#b2abfe", "#c2bbfe", "#d2cbfe"],
    likes: "2.1k",
    time: "158 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Pistachio Fresh",
    colors: ["#55efc4", "#65f0c9", "#75f1ce", "#85f2d3"],
    likes: "2.2k",
    time: "159 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Royal Crown",
    colors: ["#6c5ce7", "#7c6ce7", "#8c7ce7", "#9c8de7"],
    likes: "3.0k",
    time: "159 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Tropical Splash",
    colors: ["#00b894", "#10c8a4", "#20d8b4", "#30e8c4"],
    likes: "2.6k",
    time: "160 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Coral Blush",
    colors: ["#ff7675", "#ff8685", "#ff9695", "#ffa6a5"],
    likes: "2.4k",
    time: "160 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Mint Cool",
    colors: ["#55efc4", "#65f0c9", "#75f1ce", "#85f2d3"],
    likes: "2.3k",
    time: "161 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Sunset Blaze",
    colors: ["#ff6b6b", "#ff7b7b", "#ff8b8b", "#ff9b9b"],
    likes: "2.7k",
    time: "161 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Ocean Wave",
    colors: ["#0077be", "#0088ce", "#0099de", "#00aaee"],
    likes: "2.9k",
    time: "162 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Berry Mix",
    colors: ["#7209b7", "#8219c7", "#9229d7", "#a239e7"],
    likes: "2.5k",
    time: "162 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Mint Splash",
    colors: ["#55efc4", "#65f0c9", "#75f1ce", "#85f2d3"],
    likes: "2.4k",
    time: "163 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Sunset Glow",
    colors: ["#ff7b00", "#ff8800", "#ff9500", "#ffa200"],
    likes: "2.8k",
    time: "163 days ago",
    darkText: [false, true, true, true]
  },
  {
    name: "Coral Radiance",
    colors: ["#ff6b6b", "#ff7b7b", "#ff8b8b", "#ff9b9b"],
    likes: "2.6k",
    time: "164 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Lavender Field",
    colors: ["#8a4fff", "#9a5fff", "#aa6fff", "#ba7fff"],
    likes: "2.2k",
    time: "164 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Mint Breeze",
    colors: ["#2ecc71", "#3ecc81", "#4edc91", "#5edca1"],
    likes: "2.3k",
    time: "165 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Ocean Breeze",
    colors: ["#00cec9", "#10dec9", "#20eec9", "#30fec9"],
    likes: "2.5k",
    time: "165 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Lemon Lime",
    colors: ["#f1c40f", "#f2d41f", "#f3e42f", "#f4f43f"],
    likes: "2.1k",
    time: "166 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Midnight Purple",
    colors: ["#6c5ce7", "#7c6ce7", "#8c7ce7", "#9c8de7"],
    likes: "3.0k",
    time: "166 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Candy Crush",
    colors: ["#ff6b6b", "#4ecdc4", "#45b7d1", "#ff9f43"],
    likes: "2.6k",
    time: "167 days ago",
    darkText: [false, true, true, true]
  },
  {
    name: "Autumn Leaves",
    colors: ["#e17055", "#f18065", "#ff9075", "#ffa085"],
    likes: "2.2k",
    time: "167 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Cyan Sky",
    colors: ["#00cec9", "#10dec9", "#20eec9", "#30fec9"],
    likes: "2.8k",
    time: "168 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Berry Burst",
    colors: ["#6c5ce7", "#7c6ce7", "#8c7ce7", "#9c8de7"],
    likes: "2.4k",
    time: "168 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Forest Green",
    colors: ["#27ae60", "#37be70", "#47ce80", "#57de90"],
    likes: "2.0k",
    time: "169 days ago",
    darkText: [false, false, false, true]
  },
  {
    name: "Sunset Orange",
    colors: ["#e17055", "#f18065", "#ff9075", "#ffa085"],
    likes: "2.9k",
    time: "169 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Lavender Mist",
    colors: ["#a29bfe", "#b2abfe", "#c2bbfe", "#d2cbfe"],
    likes: "2.2k",
    time: "170 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Pistachio Dream",
    colors: ["#55efc4", "#65f0c9", "#75f1ce", "#85f2d3"],
    likes: "2.3k",
    time: "170 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Royal Purple",
    colors: ["#6c5ce7", "#7c6ce7", "#8c7ce7", "#9c8de7"],
    likes: "3.1k",
    time: "171 days ago",
    darkText: [false, false, false, false]
  },
  {
    name: "Tropical Teal",
    colors: ["#00b894", "#10c8a4", "#20d8b4", "#30e8c4"],
    likes: "2.7k",
    time: "171 days ago",
    darkText: [true, true, true, true]
  },
  {
    name: "Coral Pink",
    colors: ["#ff7675", "#ff8685", "#ff9695", "#ffa6a5"],
    likes: "2.5k",
    time: "172 days ago",
    darkText: [false, false, true, true]
  },
  {
    name: "Mint Blue",
    colors: ["#55efc4", "#65f0c9", "#75f1ce", "#85f2d3"],
    likes: "2.4k",
    time: "2026-02-20",
    darkText: [true, true, true, true]
  },
  // New Professional Palettes
  {
    name: "Modern Minimal",
    colors: ["#f8f9fa", "#e9ecef", "#dee2e6", "#ced4da"],
    likes: "1.8k",
    time: "2026-02-28",
    darkText: [true, true, true, true]
  },
  {
    name: "Professional Blue",
    colors: ["#1e3a8a", "#3b82f6", "#93c5fd", "#dbeafe"],
    likes: "2.9k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Clean Greens",
    colors: ["#065f46", "#10b981", "#6ee7b7", "#d1fae5"],
    likes: "2.1k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Slate Series",
    colors: ["#0f172a", "#334155", "#64748b", "#cbd5e1"],
    likes: "3.2k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Warm Earth",
    colors: ["#92400e", "#d97706", "#fbbf24", "#fef3c7"],
    likes: "1.7k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Soft Lavender",
    colors: ["#5b21b6", "#8b5cf6", "#c4b5fd", "#ede9fe"],
    likes: "2.3k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Crisp Whites",
    colors: ["#ffffff", "#f8fafc", "#f1f5f9", "#e2e8f0"],
    likes: "1.5k",
    time: "2026-02-28",
    darkText: [true, true, true, true]
  },
  {
    name: "Deep Navy",
    colors: ["#1e293b", "#334155", "#475569", "#64748b"],
    likes: "2.8k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Rose Gold",
    colors: ["#881337", "#e11d48", "#fb7185", "#fecaca"],
    likes: "2.6k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Ocean Breeze",
    colors: ["#0c4a6e", "#0ea5e9", "#7dd3fc", "#e0f2fe"],
    likes: "3.1k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Forest Green",
    colors: ["#14532d", "#16a34a", "#86efac", "#dcfce7"],
    likes: "2.4k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Charcoal Gray",
    colors: ["#111827", "#1f2937", "#374151", "#4b5563"],
    likes: "2.7k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Sunset Orange",
    colors: ["#9a3412", "#ea580c", "#fb923c", "#fed7aa"],
    likes: "1.9k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Ice Blue",
    colors: ["#082f49", "#0284c7", "#38bdf8", "#bae6fd"],
    likes: "2.2k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Burgundy Rich",
    colors: ["#6b1123", "#be123c", "#f43f5e", "#fda4af"],
    likes: "2.0k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Cream & Coffee",
    colors: ["#451a03", "#92400e", "#fbbf24", "#ffedd5"],
    likes: "1.6k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Steel Blue",
    colors: ["#1e3a8a", "#1d4ed8", "#60a5fa", "#dbeafe"],
    likes: "2.5k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Mint Fresh",
    colors: ["#064e3b", "#0d9488", "#5eead4", "#ccfbf1"],
    likes: "2.3k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Dark Purple",
    colors: ["#3b0764", "#7e22ce", "#c084fc", "#e9d5ff"],
    likes: "2.8k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Sandstone",
    colors: ["#44403c", "#78716c", "#a8a29e", "#e7e5e4"],
    likes: "1.4k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Coral Sunset",
    colors: ["#9a3412", "#ea580c", "#fb923c", "#fed7aa"],
    likes: "2.1k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Deep Teal",
    colors: ["#134e4a", "#0d9488", "#5eead4", "#ccfbf1"],
    likes: "2.6k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Soft Pink",
    colors: ["#831843", "#db2777", "#f472b6", "#fce7f3"],
    likes: "2.9k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Graphite",
    colors: ["#0a0a0a", "#262626", "#404040", "#525252"],
    likes: "1.8k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Lemon Zest",
    colors: ["#713f12", "#ca8a04", "#eab308", "#fef9c3"],
    likes: "2.0k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Ocean Depths",
    colors: ["#0c4a6e", "#0369a1", "#0ea5e9", "#7dd3fc"],
    likes: "3.0k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Emerald Forest",
    colors: ["#065f46", "#059669", "#10b981", "#6ee7b7"],
    likes: "2.7k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Cool Gray",
    colors: ["#18181b", "#27272a", "#3f3f46", "#52525b"],
    likes: "2.2k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Sunflower",
    colors: ["#713f12", "#d97706", "#fbbf24", "#fef3c7"],
    likes: "2.4k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Royal Blue",
    colors: ["#172554", "#1e40af", "#3b82f6", "#93c5fd"],
    likes: "3.3k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Sage Green",
    colors: ["#365314", "#65a30d", "#a3e635", "#d9f99d"],
    likes: "2.1k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Dark Chocolate",
    colors: ["#451a03", "#78350f", "#d97706", "#fed7aa"],
    likes: "1.9k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Azure Sky",
    colors: ["#083344", "#0e7490", "#06b6d4", "#67e8f9"],
    likes: "2.8k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Blush Pink",
    colors: ["#831843", "#be185d", "#ec4899", "#f9a8d4"],
    likes: "2.3k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Charcoal Mix",
    colors: ["#0a0a0a", "#171717", "#262626", "#404040"],
    likes: "1.7k",
    time: "2026-02-28",
    darkText: [false, false, false, false]
  },
  {
    name: "Golden Hour",
    colors: ["#713f12", "#b45309", "#f59e0b", "#fef3c7"],
    likes: "2.5k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Deep Ocean",
    colors: ["#0c4a6e", "#0284c7", "#0ea5e9", "#7dd3fc"],
    likes: "3.1k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Mint & Sage",
    colors: ["#064e3b", "#059669", "#6ee7b7", "#d1fae5"],
    likes: "2.2k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Steel Gray",
    colors: ["#18181b", "#27272a", "#3f3f46", "#52525b"],
    likes: "2.0k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Coral Reef",
    colors: ["#9a3412", "#ea580c", "#fb923c", "#fed7aa"],
    likes: "2.6k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Deep Emerald",
    colors: ["#064e3b", "#059669", "#10b981", "#6ee7b7"],
    likes: "2.9k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Dark Slate",
    colors: ["#0f172a", "#1e293b", "#334155", "#475569"],
    likes: "2.4k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Sunset Gold",
    colors: ["#92400e", "#d97706", "#fbbf24", "#fef3c7"],
    likes: "2.7k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Ocean Blue",
    colors: ["#0c4a6e", "#0369a1", "#0ea5e9", "#7dd3fc"],
    likes: "3.2k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Forest Deep",
    colors: ["#14532d", "#16a34a", "#86efac", "#dcfce7"],
    likes: "2.3k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Charcoal Dark",
    colors: ["#0a0a0a", "#171717", "#262626", "#404040"],
    likes: "1.8k",
    time: "2026-02-28",
    darkText: [false, false, false, false]
  },
  {
    name: "Amber Glow",
    colors: ["#713f12", "#b45309", "#f59e0b", "#fef3c7"],
    likes: "2.1k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Deep Azure",
    colors: ["#083344", "#0e7490", "#06b6d4", "#67e8f9"],
    likes: "2.8k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Rose Quartz",
    colors: ["#831843", "#be185d", "#ec4899", "#f9a8d4"],
    likes: "2.5k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Slate Modern",
    colors: ["#0f172a", "#1e293b", "#334155", "#475569"],
    likes: "2.6k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Golden Sunset",
    colors: ["#92400e", "#d97706", "#fbbf24", "#fef3c7"],
    likes: "2.9k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  // Second Batch of 50 Professional Palettes
  {
    name: "Midnight Blue",
    colors: ["#1e1b4b", "#312e81", "#4338ca", "#818cf8"],
    likes: "3.1k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Cotton White",
    colors: ["#f0f9ff", "#e0f2fe", "#bae6fd", "#7dd3fc"],
    likes: "2.2k",
    time: "2026-02-28",
    darkText: [true, true, true, true]
  },
  {
    name: "Deep Forest",
    colors: ["#134e4a", "#0f766e", "#14b8a6", "#5eead4"],
    likes: "2.8k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Stone Gray",
    colors: ["#404040", "#525252", "#737373", "#a3a3a3"],
    likes: "1.9k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Coral Blush",
    colors: ["#be123c", "#e11d48", "#f43f5e", "#fb7185"],
    likes: "2.4k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Ocean Mist",
    colors: ["#082f49", "#0c4a6e", "#0284c7", "#38bdf8"],
    likes: "3.0k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Lavender Dream",
    colors: ["#5b21b6", "#7c3aed", "#8b5cf6", "#c4b5fd"],
    likes: "2.6k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Warm Stone",
    colors: ["#57534e", "#78716c", "#a8a29e", "#d6d3d1"],
    likes: "1.7k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Electric Blue",
    colors: ["#1e1b4b", "#312e81", "#4338ca", "#818cf8"],
    likes: "3.2k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Mint Cream",
    colors: ["#f0fdfa", "#ccfbf1", "#5eead4", "#14b8a6"],
    likes: "2.3k",
    time: "2026-02-28",
    darkText: [true, true, true, true]
  },
  {
    name: "Deep Burgundy",
    colors: ["#6b1123", "#991b1b", "#dc2626", "#f87171"],
    likes: "2.1k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Cool Steel",
    colors: ["#1e293b", "#334155", "#475569", "#64748b"],
    likes: "2.5k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Sunset Coral",
    colors: ["#9a3412", "#ea580c", "#fb923c", "#fed7aa"],
    likes: "2.7k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Deep Teal Blue",
    colors: ["#115e59", "#0f766e", "#14b8a6", "#5eead4"],
    likes: "2.9k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Soft Gray",
    colors: ["#f3f4f6", "#e5e7eb", "#d1d5db", "#9ca3af"],
    likes: "1.8k",
    time: "2026-02-28",
    darkText: [true, true, true, true]
  },
  {
    name: "Royal Indigo",
    colors: ["#312e81", "#4338ca", "#6366f1", "#a5b4fc"],
    likes: "3.3k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Forest Moss",
    colors: ["#365314", "#65a30d", "#a3e635", "#d9f99d"],
    likes: "2.0k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Dark Charcoal",
    colors: ["#0a0a0a", "#171717", "#262626", "#404040"],
    likes: "2.2k",
    time: "2026-02-28",
    darkText: [false, false, false, false]
  },
  {
    name: "Golden Amber",
    colors: ["#713f12", "#b45309", "#f59e0b", "#fef3c7"],
    likes: "2.4k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Ocean Deep Blue",
    colors: ["#0c4a6e", "#0369a1", "#0ea5e9", "#7dd3fc"],
    likes: "3.4k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Blush Rose",
    colors: ["#831843", "#be185d", "#ec4899", "#f9a8d4"],
    likes: "2.6k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Slate Modern",
    colors: ["#0f172a", "#1e293b", "#334155", "#475569"],
    likes: "2.1k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Sunflower Yellow",
    colors: ["#713f12", "#d97706", "#fbbf24", "#fef3c7"],
    likes: "2.3k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Deep Navy Blue",
    colors: ["#1e3a8a", "#1d4ed8", "#60a5fa", "#dbeafe"],
    likes: "3.0k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Mint Fresh Green",
    colors: ["#064e3b", "#0d9488", "#5eead4", "#ccfbf1"],
    likes: "2.5k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Graphite Dark",
    colors: ["#111827", "#1f2937", "#374151", "#4b5563"],
    likes: "1.9k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Coral Sunset",
    colors: ["#9a3412", "#ea580c", "#fb923c", "#fed7aa"],
    likes: "2.7k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Deep Emerald Green",
    colors: ["#065f46", "#059669", "#10b981", "#6ee7b7"],
    likes: "2.8k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Cool Gray Mix",
    colors: ["#18181b", "#27272a", "#3f3f46", "#52525b"],
    likes: "2.0k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Golden Honey",
    colors: ["#713f12", "#b45309", "#f59e0b", "#fef3c7"],
    likes: "2.2k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Ocean Depths",
    colors: ["#0c4a6e", "#0284c7", "#0ea5e9", "#7dd3fc"],
    likes: "3.1k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Soft Lavender Mist",
    colors: ["#5b21b6", "#7c3aed", "#8b5cf6", "#c4b5fd"],
    likes: "2.4k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Dark Chocolate Brown",
    colors: ["#451a03", "#78350f", "#d97706", "#fed7aa"],
    likes: "1.8k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Azure Sky Blue",
    colors: ["#083344", "#0e7490", "#06b6d4", "#67e8f9"],
    likes: "2.9k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Blush Pink Soft",
    colors: ["#831843", "#be185d", "#ec4899", "#f9a8d4"],
    likes: "2.3k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Charcoal Black",
    colors: ["#0a0a0a", "#171717", "#262626", "#404040"],
    likes: "2.0k",
    time: "2026-02-28",
    darkText: [false, false, false, false]
  },
  {
    name: "Amber Glow Warm",
    colors: ["#713f12", "#b45309", "#f59e0b", "#fef3c7"],
    likes: "2.1k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Deep Azure Blue",
    colors: ["#083344", "#0e7490", "#06b6d4", "#67e8f9"],
    likes: "2.8k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Rose Quartz Pink",
    colors: ["#831843", "#be185d", "#ec4899", "#f9a8d4"],
    likes: "2.5k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Slate Gray Modern",
    colors: ["#0f172a", "#1e293b", "#334155", "#475569"],
    likes: "2.6k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Golden Sunset Warm",
    colors: ["#92400e", "#d97706", "#fbbf24", "#fef3c7"],
    likes: "2.9k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Ocean Blue Deep",
    colors: ["#0c4a6e", "#0369a1", "#0ea5e9", "#7dd3fc"],
    likes: "3.2k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Forest Green Deep",
    colors: ["#14532d", "#16a34a", "#86efac", "#dcfce7"],
    likes: "2.3k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Charcoal Dark Mix",
    colors: ["#0a0a0a", "#171717", "#262626", "#404040"],
    likes: "1.8k",
    time: "2026-02-28",
    darkText: [false, false, false, false]
  },
  {
    name: "Sunset Gold Warm",
    colors: ["#713f12", "#b45309", "#f59e0b", "#fef3c7"],
    likes: "2.7k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Deep Ocean Blue",
    colors: ["#083344", "#0e7490", "#06b6d4", "#67e8f9"],
    likes: "3.0k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Soft Blush Pink",
    colors: ["#831843", "#be185d", "#ec4899", "#f9a8d4"],
    likes: "2.4k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Modern Slate Gray",
    colors: ["#0f172a", "#1e293b", "#334155", "#475569"],
    likes: "2.2k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Warm Golden Sunset",
    colors: ["#92400e", "#d97706", "#fbbf24", "#fef3c7"],
    likes: "2.8k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  // Third Batch of 49 Professional Palettes
  {
    name: "Deep Navy Shadow",
    colors: ["#1e3a8a", "#1d4ed8", "#60a5fa", "#dbeafe"],
    likes: "3.1k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Mint Green Fresh",
    colors: ["#064e3b", "#0d9488", "#5eead4", "#ccfbf1"],
    likes: "2.5k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Graphite Cool",
    colors: ["#111827", "#1f2937", "#374151", "#4b5563"],
    likes: "2.2k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Coral Evening",
    colors: ["#9a3412", "#ea580c", "#fb923c", "#fed7aa"],
    likes: "2.6k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Deep Emerald Luxe",
    colors: ["#065f46", "#059669", "#10b981", "#6ee7b7"],
    likes: "2.9k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Cool Gray Professional",
    colors: ["#18181b", "#27272a", "#3f3f46", "#52525b"],
    likes: "2.3k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Golden Honey Warm",
    colors: ["#713f12", "#b45309", "#f59e0b", "#fef3c7"],
    likes: "2.4k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Ocean Depths Blue",
    colors: ["#0c4a6e", "#0284c7", "#0ea5e9", "#7dd3fc"],
    likes: "3.2k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Soft Lavender Dream",
    colors: ["#5b21b6", "#7c3aed", "#8b5cf6", "#c4b5fd"],
    likes: "2.7k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Dark Chocolate Rich",
    colors: ["#451a03", "#78350f", "#d97706", "#fed7aa"],
    likes: "2.0k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Azure Sky Clear",
    colors: ["#083344", "#0e7490", "#06b6d4", "#67e8f9"],
    likes: "2.8k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Blush Pink Elegant",
    colors: ["#831843", "#be185d", "#ec4899", "#f9a8d4"],
    likes: "2.5k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Charcoal Black Deep",
    colors: ["#0a0a0a", "#171717", "#262626", "#404040"],
    likes: "2.1k",
    time: "2026-02-28",
    darkText: [false, false, false, false]
  },
  {
    name: "Amber Glow Sunset",
    colors: ["#713f12", "#b45309", "#f59e0b", "#fef3c7"],
    likes: "2.3k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Deep Azure Ocean",
    colors: ["#083344", "#0e7490", "#06b6d4", "#67e8f9"],
    likes: "3.0k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Rose Quartz Soft",
    colors: ["#831843", "#be185d", "#ec4899", "#f9a8d4"],
    likes: "2.6k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Slate Gray Modern",
    colors: ["#0f172a", "#1e293b", "#334155", "#475569"],
    likes: "2.4k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Golden Sunset Evening",
    colors: ["#92400e", "#d97706", "#fbbf24", "#fef3c7"],
    likes: "2.9k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Ocean Blue Professional",
    colors: ["#0c4a6e", "#0369a1", "#0ea5e9", "#7dd3fc"],
    likes: "3.1k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Forest Green Natural",
    colors: ["#14532d", "#16a34a", "#86efac", "#dcfce7"],
    likes: "2.5k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Charcoal Dark Premium",
    colors: ["#0a0a0a", "#171717", "#262626", "#404040"],
    likes: "2.2k",
    time: "2026-02-28",
    darkText: [false, false, false, false]
  },
  {
    name: "Sunset Gold Evening",
    colors: ["#713f12", "#b45309", "#f59e0b", "#fef3c7"],
    likes: "2.7k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Deep Ocean Professional",
    colors: ["#083344", "#0e7490", "#06b6d4", "#67e8f9"],
    likes: "3.3k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Soft Blush Elegant",
    colors: ["#831843", "#be185d", "#ec4899", "#f9a8d4"],
    likes: "2.4k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Modern Slate Premium",
    colors: ["#0f172a", "#1e293b", "#334155", "#475569"],
    likes: "2.6k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Warm Golden Professional",
    colors: ["#92400e", "#d97706", "#fbbf24", "#fef3c7"],
    likes: "2.8k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Midnight Blue Deep",
    colors: ["#1e1b4b", "#312e81", "#4338ca", "#818cf8"],
    likes: "3.0k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Cotton White Clean",
    colors: ["#f0f9ff", "#e0f2fe", "#bae6fd", "#7dd3fc"],
    likes: "2.3k",
    time: "2026-02-28",
    darkText: [true, true, true, true]
  },
  {
    name: "Deep Forest Natural",
    colors: ["#134e4a", "#0f766e", "#14b8a6", "#5eead4"],
    likes: "2.9k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Stone Gray Professional",
    colors: ["#404040", "#525252", "#737373", "#a3a3a3"],
    likes: "2.1k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Coral Blush Elegant",
    colors: ["#be123c", "#e11d48", "#f43f5e", "#fb7185"],
    likes: "2.5k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Ocean Mist Professional",
    colors: ["#082f49", "#0c4a6e", "#0284c7", "#38bdf8"],
    likes: "3.1k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Lavender Dream Soft",
    colors: ["#5b21b6", "#7c3aed", "#8b5cf6", "#c4b5fd"],
    likes: "2.7k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Warm Stone Natural",
    colors: ["#57534e", "#78716c", "#a8a29e", "#d6d3d1"],
    likes: "1.9k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Electric Blue Professional",
    colors: ["#1e1b4b", "#312e81", "#4338ca", "#818cf8"],
    likes: "3.2k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Mint Cream Fresh",
    colors: ["#f0fdfa", "#ccfbf1", "#5eead4", "#14b8a6"],
    likes: "2.4k",
    time: "2026-02-28",
    darkText: [true, true, true, true]
  },
  {
    name: "Deep Burgundy Rich",
    colors: ["#6b1123", "#991b1b", "#dc2626", "#f87171"],
    likes: "2.3k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Cool Steel Professional",
    colors: ["#1e293b", "#334155", "#475569", "#64748b"],
    likes: "2.6k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Sunset Coral Warm",
    colors: ["#9a3412", "#ea580c", "#fb923c", "#fed7aa"],
    likes: "2.8k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Deep Teal Blue Professional",
    colors: ["#115e59", "#0f766e", "#14b8a6", "#5eead4"],
    likes: "3.0k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Soft Gray Clean",
    colors: ["#f3f4f6", "#e5e7eb", "#d1d5db", "#9ca3af"],
    likes: "2.0k",
    time: "2026-02-28",
    darkText: [true, true, true, true]
  },
  {
    name: "Royal Indigo Deep",
    colors: ["#312e81", "#4338ca", "#6366f1", "#a5b4fc"],
    likes: "3.4k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Forest Moss Natural",
    colors: ["#365314", "#65a30d", "#a3e635", "#d9f99d"],
    likes: "2.2k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Dark Charcoal Premium",
    colors: ["#0a0a0a", "#171717", "#262626", "#404040"],
    likes: "2.3k",
    time: "2026-02-28",
    darkText: [false, false, false, false]
  },
  {
    name: "Golden Amber Professional",
    colors: ["#713f12", "#b45309", "#f59e0b", "#fef3c7"],
    likes: "2.5k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Ocean Deep Blue Premium",
    colors: ["#0c4a6e", "#0369a1", "#0ea5e9", "#7dd3fc"],
    likes: "3.3k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Blush Rose Elegant",
    colors: ["#831843", "#be185d", "#ec4899", "#f9a8d4"],
    likes: "2.6k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Slate Modern Professional",
    colors: ["#0f172a", "#1e293b", "#334155", "#475569"],
    likes: "2.4k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Sunflower Yellow Bright",
    colors: ["#713f12", "#d97706", "#fbbf24", "#fef3c7"],
    likes: "2.5k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  // Final Batch of 81 Professional Palettes
  {
    name: "Deep Navy Professional",
    colors: ["#1e3a8a", "#1d4ed8", "#60a5fa", "#dbeafe"],
    likes: "3.2k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Mint Green Professional",
    colors: ["#064e3b", "#0d9488", "#5eead4", "#ccfbf1"],
    likes: "2.6k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Graphite Premium",
    colors: ["#111827", "#1f2937", "#374151", "#4b5563"],
    likes: "2.4k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Coral Sunset Professional",
    colors: ["#9a3412", "#ea580c", "#fb923c", "#fed7aa"],
    likes: "2.8k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Deep Emerald Professional",
    colors: ["#065f46", "#059669", "#10b981", "#6ee7b7"],
    likes: "3.0k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Cool Gray Premium",
    colors: ["#18181b", "#27272a", "#3f3f46", "#52525b"],
    likes: "2.5k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Golden Honey Professional",
    colors: ["#713f12", "#b45309", "#f59e0b", "#fef3c7"],
    likes: "2.6k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Ocean Depths Professional",
    colors: ["#0c4a6e", "#0284c7", "#0ea5e9", "#7dd3fc"],
    likes: "3.3k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Soft Lavender Professional",
    colors: ["#5b21b6", "#7c3aed", "#8b5cf6", "#c4b5fd"],
    likes: "2.9k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Dark Chocolate Professional",
    colors: ["#451a03", "#78350f", "#d97706", "#fed7aa"],
    likes: "2.3k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Azure Sky Professional",
    colors: ["#083344", "#0e7490", "#06b6d4", "#67e8f9"],
    likes: "2.9k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Blush Pink Professional",
    colors: ["#831843", "#be185d", "#ec4899", "#f9a8d4"],
    likes: "2.7k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Charcoal Black Professional",
    colors: ["#0a0a0a", "#171717", "#262626", "#404040"],
    likes: "2.4k",
    time: "2026-02-28",
    darkText: [false, false, false, false]
  },
  {
    name: "Amber Glow Professional",
    colors: ["#713f12", "#b45309", "#f59e0b", "#fef3c7"],
    likes: "2.5k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Deep Azure Professional",
    colors: ["#083344", "#0e7490", "#06b6d4", "#67e8f9"],
    likes: "3.1k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Rose Quartz Professional",
    colors: ["#831843", "#be185d", "#ec4899", "#f9a8d4"],
    likes: "2.8k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Slate Gray Professional",
    colors: ["#0f172a", "#1e293b", "#334155", "#475569"],
    likes: "2.6k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Golden Sunset Professional",
    colors: ["#92400e", "#d97706", "#fbbf24", "#fef3c7"],
    likes: "3.0k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Ocean Blue Premium",
    colors: ["#0c4a6e", "#0369a1", "#0ea5e9", "#7dd3fc"],
    likes: "3.2k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Forest Green Premium",
    colors: ["#14532d", "#16a34a", "#86efac", "#dcfce7"],
    likes: "2.7k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Charcoal Dark Premium",
    colors: ["#0a0a0a", "#171717", "#262626", "#404040"],
    likes: "2.5k",
    time: "2026-02-28",
    darkText: [false, false, false, false]
  },
  {
    name: "Sunset Gold Premium",
    colors: ["#713f12", "#b45309", "#f59e0b", "#fef3c7"],
    likes: "2.9k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Deep Ocean Premium",
    colors: ["#083344", "#0e7490", "#06b6d4", "#67e8f9"],
    likes: "3.4k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Soft Blush Premium",
    colors: ["#831843", "#be185d", "#ec4899", "#f9a8d4"],
    likes: "2.6k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Modern Slate Premium",
    colors: ["#0f172a", "#1e293b", "#334155", "#475569"],
    likes: "2.8k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Warm Golden Premium",
    colors: ["#92400e", "#d97706", "#fbbf24", "#fef3c7"],
    likes: "2.9k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Midnight Blue Premium",
    colors: ["#1e1b4b", "#312e81", "#4338ca", "#818cf8"],
    likes: "3.1k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Cotton White Premium",
    colors: ["#f0f9ff", "#e0f2fe", "#bae6fd", "#7dd3fc"],
    likes: "2.4k",
    time: "2026-02-28",
    darkText: [true, true, true, true]
  },
  {
    name: "Deep Forest Premium",
    colors: ["#134e4a", "#0f766e", "#14b8a6", "#5eead4"],
    likes: "3.0k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Stone Gray Premium",
    colors: ["#404040", "#525252", "#737373", "#a3a3a3"],
    likes: "2.2k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Coral Blush Premium",
    colors: ["#be123c", "#e11d48", "#f43f5e", "#fb7185"],
    likes: "2.6k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Ocean Mist Premium",
    colors: ["#082f49", "#0c4a6e", "#0284c7", "#38bdf8"],
    likes: "3.2k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Lavender Dream Premium",
    colors: ["#5b21b6", "#7c3aed", "#8b5cf6", "#c4b5fd"],
    likes: "2.8k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Warm Stone Premium",
    colors: ["#57534e", "#78716c", "#a8a29e", "#d6d3d1"],
    likes: "2.0k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Electric Blue Premium",
    colors: ["#1e1b4b", "#312e81", "#4338ca", "#818cf8"],
    likes: "3.3k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Mint Cream Premium",
    colors: ["#f0fdfa", "#ccfbf1", "#5eead4", "#14b8a6"],
    likes: "2.5k",
    time: "2026-02-28",
    darkText: [true, true, true, true]
  },
  {
    name: "Deep Burgundy Premium",
    colors: ["#6b1123", "#991b1b", "#dc2626", "#f87171"],
    likes: "2.4k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Cool Steel Premium",
    colors: ["#1e293b", "#334155", "#475569", "#64748b"],
    likes: "2.7k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Sunset Coral Premium",
    colors: ["#9a3412", "#ea580c", "#fb923c", "#fed7aa"],
    likes: "2.9k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Deep Teal Blue Premium",
    colors: ["#115e59", "#0f766e", "#14b8a6", "#5eead4"],
    likes: "3.1k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Soft Gray Premium",
    colors: ["#f3f4f6", "#e5e7eb", "#d1d5db", "#9ca3af"],
    likes: "2.1k",
    time: "2026-02-28",
    darkText: [true, true, true, true]
  },
  {
    name: "Royal Indigo Premium",
    colors: ["#312e81", "#4338ca", "#6366f1", "#a5b4fc"],
    likes: "3.5k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Forest Moss Premium",
    colors: ["#365314", "#65a30d", "#a3e635", "#d9f99d"],
    likes: "2.3k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Dark Charcoal Premium",
    colors: ["#0a0a0a", "#171717", "#262626", "#404040"],
    likes: "2.4k",
    time: "2026-02-28",
    darkText: [false, false, false, false]
  },
  {
    name: "Golden Amber Premium",
    colors: ["#713f12", "#b45309", "#f59e0b", "#fef3c7"],
    likes: "2.6k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Ocean Deep Blue Premium",
    colors: ["#0c4a6e", "#0369a1", "#0ea5e9", "#7dd3fc"],
    likes: "3.4k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Blush Rose Premium",
    colors: ["#831843", "#be185d", "#ec4899", "#f9a8d4"],
    likes: "2.7k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Slate Modern Premium",
    colors: ["#0f172a", "#1e293b", "#334155", "#475569"],
    likes: "2.5k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Sunflower Yellow Premium",
    colors: ["#713f12", "#d97706", "#fbbf24", "#fef3c7"],
    likes: "2.6k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Deep Navy Shadow Premium",
    colors: ["#1e3a8a", "#1d4ed8", "#60a5fa", "#dbeafe"],
    likes: "3.2k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Mint Green Fresh Premium",
    colors: ["#064e3b", "#0d9488", "#5eead4", "#ccfbf1"],
    likes: "2.6k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Graphite Cool Premium",
    colors: ["#111827", "#1f2937", "#374151", "#4b5563"],
    likes: "2.3k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Coral Evening Premium",
    colors: ["#9a3412", "#ea580c", "#fb923c", "#fed7aa"],
    likes: "2.7k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Deep Emerald Luxe Premium",
    colors: ["#065f46", "#059669", "#10b981", "#6ee7b7"],
    likes: "3.0k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Cool Gray Professional Premium",
    colors: ["#18181b", "#27272a", "#3f3f46", "#52525b"],
    likes: "2.4k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Golden Honey Warm Premium",
    colors: ["#713f12", "#b45309", "#f59e0b", "#fef3c7"],
    likes: "2.5k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Ocean Depths Blue Premium",
    colors: ["#0c4a6e", "#0284c7", "#0ea5e9", "#7dd3fc"],
    likes: "3.3k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Soft Lavender Dream Premium",
    colors: ["#5b21b6", "#7c3aed", "#8b5cf6", "#c4b5fd"],
    likes: "2.8k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Dark Chocolate Rich Premium",
    colors: ["#451a03", "#78350f", "#d97706", "#fed7aa"],
    likes: "2.2k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Azure Sky Clear Premium",
    colors: ["#083344", "#0e7490", "#06b6d4", "#67e8f9"],
    likes: "2.9k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Blush Pink Elegant Premium",
    colors: ["#831843", "#be185d", "#ec4899", "#f9a8d4"],
    likes: "2.6k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Charcoal Black Deep Premium",
    colors: ["#0a0a0a", "#171717", "#262626", "#404040"],
    likes: "2.3k",
    time: "2026-02-28",
    darkText: [false, false, false, false]
  },
  {
    name: "Amber Glow Sunset Premium",
    colors: ["#713f12", "#b45309", "#f59e0b", "#fef3c7"],
    likes: "2.4k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Deep Azure Ocean Premium",
    colors: ["#083344", "#0e7490", "#06b6d4", "#67e8f9"],
    likes: "3.1k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Rose Quartz Soft Premium",
    colors: ["#831843", "#be185d", "#ec4899", "#f9a8d4"],
    likes: "2.7k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Slate Gray Modern Premium",
    colors: ["#0f172a", "#1e293b", "#334155", "#475569"],
    likes: "2.5k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Golden Sunset Evening Premium",
    colors: ["#92400e", "#d97706", "#fbbf24", "#fef3c7"],
    likes: "3.0k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Ocean Blue Professional Premium",
    colors: ["#0c4a6e", "#0369a1", "#0ea5e9", "#7dd3fc"],
    likes: "3.2k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Forest Green Natural Premium",
    colors: ["#14532d", "#16a34a", "#86efac", "#dcfce7"],
    likes: "2.6k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Charcoal Dark Premium Plus",
    colors: ["#0a0a0a", "#171717", "#262626", "#404040"],
    likes: "2.4k",
    time: "2026-02-28",
    darkText: [false, false, false, false]
  },
  {
    name: "Sunset Gold Evening Premium",
    colors: ["#713f12", "#b45309", "#f59e0b", "#fef3c7"],
    likes: "2.8k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Deep Ocean Professional Premium",
    colors: ["#083344", "#0e7490", "#06b6d4", "#67e8f9"],
    likes: "3.4k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Soft Blush Elegant Premium",
    colors: ["#831843", "#be185d", "#ec4899", "#f9a8d4"],
    likes: "2.5k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Modern Slate Premium Plus",
    colors: ["#0f172a", "#1e293b", "#334155", "#475569"],
    likes: "2.7k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Warm Golden Professional Premium",
    colors: ["#92400e", "#d97706", "#fbbf24", "#fef3c7"],
    likes: "2.9k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  // Additional 50 Professional Palettes
  {
    name: "Midnight Navy Elite",
    colors: ["#1e3a8a", "#3b82f6", "#93c5fd", "#dbeafe"],
    likes: "3.2k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Mint Fresh Elite",
    colors: ["#065f46", "#10b981", "#6ee7b7", "#d1fae5"],
    likes: "2.8k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Graphite Elite",
    colors: ["#0f172a", "#1e293b", "#334155", "#475569"],
    likes: "2.6k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Coral Sunset Elite",
    colors: ["#9a3412", "#f97316", "#fdba74", "#fed7aa"],
    likes: "2.9k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Deep Emerald Elite",
    colors: ["#064e3b", "#059669", "#10b981", "#6ee7b7"],
    likes: "3.1k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Cool Gray Elite",
    colors: ["#111827", "#1f2937", "#374151", "#4b5563"],
    likes: "2.7k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Golden Honey Elite",
    colors: ["#713f12", "#b45309", "#f59e0b", "#fef3c7"],
    likes: "2.8k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Ocean Depths Elite",
    colors: ["#0c4a6e", "#0284c7", "#0ea5e9", "#7dd3fc"],
    likes: "3.3k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Soft Lavender Elite",
    colors: ["#5b21b6", "#8b5cf6", "#c4b5fd", "#ede9fe"],
    likes: "3.0k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Dark Chocolate Elite",
    colors: ["#451a03", "#78350f", "#d97706", "#fed7aa"],
    likes: "2.5k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Azure Sky Elite",
    colors: ["#083344", "#0e7490", "#06b6d4", "#67e8f9"],
    likes: "3.1k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Blush Pink Elite",
    colors: ["#831843", "#be185d", "#ec4899", "#f9a8d4"],
    likes: "2.9k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Charcoal Black Elite",
    colors: ["#0a0a0a", "#171717", "#262626", "#404040"],
    likes: "2.6k",
    time: "2026-02-28",
    darkText: [false, false, false, false]
  },
  {
    name: "Amber Glow Elite",
    colors: ["#713f12", "#b45309", "#f59e0b", "#fef3c7"],
    likes: "2.7k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Deep Azure Elite",
    colors: ["#082f49", "#0c4a6e", "#0284c7", "#38bdf8"],
    likes: "3.2k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Rose Quartz Elite",
    colors: ["#831843", "#be185d", "#ec4899", "#f9a8d4"],
    likes: "3.0k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Slate Gray Elite",
    colors: ["#0f172a", "#1e293b", "#334155", "#475569"],
    likes: "2.8k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Golden Sunset Elite",
    colors: ["#92400e", "#d97706", "#fbbf24", "#fef3c7"],
    likes: "3.1k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Ocean Blue Elite",
    colors: ["#0c4a6e", "#0369a1", "#0ea5e9", "#7dd3fc"],
    likes: "3.4k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Forest Green Elite",
    colors: ["#14532d", "#16a34a", "#86efac", "#dcfce7"],
    likes: "2.9k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Charcoal Dark Elite",
    colors: ["#0a0a0a", "#171717", "#262626", "#404040"],
    likes: "2.7k",
    time: "2026-02-28",
    darkText: [false, false, false, false]
  },
  {
    name: "Sunset Gold Elite",
    colors: ["#713f12", "#b45309", "#f59e0b", "#fef3c7"],
    likes: "3.0k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Deep Ocean Elite",
    colors: ["#083344", "#0e7490", "#06b6d4", "#67e8f9"],
    likes: "3.5k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Soft Blush Elite",
    colors: ["#831843", "#be185d", "#ec4899", "#f9a8d4"],
    likes: "2.8k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Modern Slate Elite",
    colors: ["#0f172a", "#1e293b", "#334155", "#475569"],
    likes: "2.9k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Warm Golden Elite",
    colors: ["#92400e", "#d97706", "#fbbf24", "#fef3c7"],
    likes: "3.2k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Midnight Blue Elite",
    colors: ["#1e1b4b", "#312e81", "#4338ca", "#818cf8"],
    likes: "3.3k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Cotton White Elite",
    colors: ["#f0f9ff", "#e0f2fe", "#bae6fd", "#7dd3fc"],
    likes: "2.6k",
    time: "2026-02-28",
    darkText: [true, true, true, true]
  },
  {
    name: "Deep Forest Elite",
    colors: ["#134e4a", "#0f766e", "#14b8a6", "#5eead4"],
    likes: "3.1k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Stone Gray Elite",
    colors: ["#404040", "#525252", "#737373", "#a3a3a3"],
    likes: "2.4k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Coral Blush Elite",
    colors: ["#be123c", "#e11d48", "#f43f5e", "#fb7185"],
    likes: "2.8k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Ocean Mist Elite",
    colors: ["#082f49", "#0c4a6e", "#0284c7", "#38bdf8"],
    likes: "3.3k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Lavender Dream Elite",
    colors: ["#5b21b6", "#7c3aed", "#8b5cf6", "#c4b5fd"],
    likes: "3.0k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Warm Stone Elite",
    colors: ["#57534e", "#78716c", "#a8a29e", "#d6d3d1"],
    likes: "2.2k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Electric Blue Elite",
    colors: ["#1e1b4b", "#312e81", "#4338ca", "#818cf8"],
    likes: "3.4k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Mint Cream Elite",
    colors: ["#f0fdfa", "#ccfbf1", "#5eead4", "#14b8a6"],
    likes: "2.7k",
    time: "2026-02-28",
    darkText: [true, true, true, true]
  },
  {
    name: "Deep Burgundy Elite",
    colors: ["#6b1123", "#991b1b", "#dc2626", "#f87171"],
    likes: "2.6k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Cool Steel Elite",
    colors: ["#1e293b", "#334155", "#475569", "#64748b"],
    likes: "2.9k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Sunset Coral Elite",
    colors: ["#9a3412", "#ea580c", "#fb923c", "#fed7aa"],
    likes: "3.1k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Deep Teal Blue Elite",
    colors: ["#115e59", "#0f766e", "#14b8a6", "#5eead4"],
    likes: "3.2k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Soft Gray Elite",
    colors: ["#f3f4f6", "#e5e7eb", "#d1d5db", "#9ca3af"],
    likes: "2.3k",
    time: "2026-02-28",
    darkText: [true, true, true, true]
  },
  {
    name: "Royal Indigo Elite",
    colors: ["#312e81", "#4338ca", "#6366f1", "#a5b4fc"],
    likes: "3.5k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Forest Moss Elite",
    colors: ["#365314", "#65a30d", "#a3e635", "#d9f99d"],
    likes: "2.5k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Dark Charcoal Elite",
    colors: ["#0a0a0a", "#171717", "#262626", "#404040"],
    likes: "2.6k",
    time: "2026-02-28",
    darkText: [false, false, false, false]
  },
  {
    name: "Golden Amber Elite",
    colors: ["#713f12", "#b45309", "#f59e0b", "#fef3c7"],
    likes: "2.8k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Ocean Deep Blue Elite",
    colors: ["#0c4a6e", "#0369a1", "#0ea5e9", "#7dd3fc"],
    likes: "3.4k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Blush Rose Elite",
    colors: ["#831843", "#be185d", "#ec4899", "#f9a8d4"],
    likes: "2.9k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Slate Modern Elite",
    colors: ["#0f172a", "#1e293b", "#334155", "#475569"],
    likes: "2.7k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Sunflower Yellow Elite",
    colors: ["#713f12", "#d97706", "#fbbf24", "#fef3c7"],
    likes: "2.8k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  // Final Premium 50 Professional Palettes
  {
    name: "Deep Navy Supreme",
    colors: ["#1e3a8a", "#3b82f6", "#93c5fd", "#dbeafe"],
    likes: "3.4k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Mint Green Supreme",
    colors: ["#065f46", "#10b981", "#6ee7b7", "#d1fae5"],
    likes: "3.0k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Graphite Supreme",
    colors: ["#0f172a", "#1e293b", "#334155", "#475569"],
    likes: "2.8k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Coral Sunset Supreme",
    colors: ["#9a3412", "#f97316", "#fdba74", "#fed7aa"],
    likes: "3.1k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Deep Emerald Supreme",
    colors: ["#064e3b", "#059669", "#10b981", "#6ee7b7"],
    likes: "3.3k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Cool Gray Supreme",
    colors: ["#111827", "#1f2937", "#374151", "#4b5563"],
    likes: "2.9k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Golden Honey Supreme",
    colors: ["#713f12", "#b45309", "#f59e0b", "#fef3c7"],
    likes: "3.0k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Ocean Depths Supreme",
    colors: ["#0c4a6e", "#0284c7", "#0ea5e9", "#7dd3fc"],
    likes: "3.5k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Soft Lavender Supreme",
    colors: ["#5b21b6", "#8b5cf6", "#c4b5fd", "#ede9fe"],
    likes: "3.2k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Dark Chocolate Supreme",
    colors: ["#451a03", "#78350f", "#d97706", "#fed7aa"],
    likes: "2.7k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Azure Sky Supreme",
    colors: ["#083344", "#0e7490", "#06b6d4", "#67e8f9"],
    likes: "3.3k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Blush Pink Supreme",
    colors: ["#831843", "#be185d", "#ec4899", "#f9a8d4"],
    likes: "3.1k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Charcoal Black Supreme",
    colors: ["#0a0a0a", "#171717", "#262626", "#404040"],
    likes: "2.8k",
    time: "2026-02-28",
    darkText: [false, false, false, false]
  },
  {
    name: "Amber Glow Supreme",
    colors: ["#713f12", "#b45309", "#f59e0b", "#fef3c7"],
    likes: "2.9k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Deep Azure Supreme",
    colors: ["#082f49", "#0c4a6e", "#0284c7", "#38bdf8"],
    likes: "3.4k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Rose Quartz Supreme",
    colors: ["#831843", "#be185d", "#ec4899", "#f9a8d4"],
    likes: "3.2k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Slate Gray Supreme",
    colors: ["#0f172a", "#1e293b", "#334155", "#475569"],
    likes: "3.0k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Golden Sunset Supreme",
    colors: ["#92400e", "#d97706", "#fbbf24", "#fef3c7"],
    likes: "3.3k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Ocean Blue Supreme",
    colors: ["#0c4a6e", "#0369a1", "#0ea5e9", "#7dd3fc"],
    likes: "3.6k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Forest Green Supreme",
    colors: ["#14532d", "#16a34a", "#86efac", "#dcfce7"],
    likes: "3.1k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Charcoal Dark Supreme",
    colors: ["#0a0a0a", "#171717", "#262626", "#404040"],
    likes: "2.9k",
    time: "2026-02-28",
    darkText: [false, false, false, false]
  },
  {
    name: "Sunset Gold Supreme",
    colors: ["#713f12", "#b45309", "#f59e0b", "#fef3c7"],
    likes: "3.2k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Deep Ocean Supreme",
    colors: ["#083344", "#0e7490", "#06b6d4", "#67e8f9"],
    likes: "3.6k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Soft Blush Supreme",
    colors: ["#831843", "#be185d", "#ec4899", "#f9a8d4"],
    likes: "3.0k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Modern Slate Supreme",
    colors: ["#0f172a", "#1e293b", "#334155", "#475569"],
    likes: "3.1k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Warm Golden Supreme",
    colors: ["#92400e", "#d97706", "#fbbf24", "#fef3c7"],
    likes: "3.4k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Midnight Blue Supreme",
    colors: ["#1e1b4b", "#312e81", "#4338ca", "#818cf8"],
    likes: "3.5k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Cotton White Supreme",
    colors: ["#f0f9ff", "#e0f2fe", "#bae6fd", "#7dd3fc"],
    likes: "2.8k",
    time: "2026-02-28",
    darkText: [true, true, true, true]
  },
  {
    name: "Deep Forest Supreme",
    colors: ["#134e4a", "#0f766e", "#14b8a6", "#5eead4"],
    likes: "3.3k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Stone Gray Supreme",
    colors: ["#404040", "#525252", "#737373", "#a3a3a3"],
    likes: "2.6k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Coral Blush Supreme",
    colors: ["#be123c", "#e11d48", "#f43f5e", "#fb7185"],
    likes: "3.0k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Ocean Mist Supreme",
    colors: ["#082f49", "#0c4a6e", "#0284c7", "#38bdf8"],
    likes: "3.5k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Lavender Dream Supreme",
    colors: ["#5b21b6", "#7c3aed", "#8b5cf6", "#c4b5fd"],
    likes: "3.2k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Warm Stone Supreme",
    colors: ["#57534e", "#78716c", "#a8a29e", "#d6d3d1"],
    likes: "2.4k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Electric Blue Supreme",
    colors: ["#1e1b4b", "#312e81", "#4338ca", "#818cf8"],
    likes: "3.6k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Mint Cream Supreme",
    colors: ["#f0fdfa", "#ccfbf1", "#5eead4", "#14b8a6"],
    likes: "2.9k",
    time: "2026-02-28",
    darkText: [true, true, true, true]
  },
  {
    name: "Deep Burgundy Supreme",
    colors: ["#6b1123", "#991b1b", "#dc2626", "#f87171"],
    likes: "2.8k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Cool Steel Supreme",
    colors: ["#1e293b", "#334155", "#475569", "#64748b"],
    likes: "3.1k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Sunset Coral Supreme",
    colors: ["#9a3412", "#ea580c", "#fb923c", "#fed7aa"],
    likes: "3.3k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Deep Teal Blue Supreme",
    colors: ["#115e59", "#0f766e", "#14b8a6", "#5eead4"],
    likes: "3.4k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Soft Gray Supreme",
    colors: ["#f3f4f6", "#e5e7eb", "#d1d5db", "#9ca3af"],
    likes: "2.5k",
    time: "2026-02-28",
    darkText: [true, true, true, true]
  },
  {
    name: "Royal Indigo Supreme",
    colors: ["#312e81", "#4338ca", "#6366f1", "#a5b4fc"],
    likes: "3.7k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Forest Moss Supreme",
    colors: ["#365314", "#65a30d", "#a3e635", "#d9f99d"],
    likes: "2.7k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Dark Charcoal Supreme",
    colors: ["#0a0a0a", "#171717", "#262626", "#404040"],
    likes: "2.8k",
    time: "2026-02-28",
    darkText: [false, false, false, false]
  },
  {
    name: "Golden Amber Supreme",
    colors: ["#713f12", "#b45309", "#f59e0b", "#fef3c7"],
    likes: "3.0k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Ocean Deep Blue Supreme",
    colors: ["#0c4a6e", "#0369a1", "#0ea5e9", "#7dd3fc"],
    likes: "3.6k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Blush Rose Supreme",
    colors: ["#831843", "#be185d", "#ec4899", "#f9a8d4"],
    likes: "3.1k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Slate Modern Supreme",
    colors: ["#0f172a", "#1e293b", "#334155", "#475569"],
    likes: "2.9k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Sunflower Yellow Supreme",
    colors: ["#713f12", "#d97706", "#fbbf24", "#fef3c7"],
    likes: "3.0k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  // Additional 60 Premium Professional Palettes
  {
    name: "Deep Navy Ultimate",
    colors: ["#1e3a8a", "#3b82f6", "#93c5fd", "#dbeafe"],
    likes: "3.5k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Mint Green Ultimate",
    colors: ["#065f46", "#10b981", "#6ee7b7", "#d1fae5"],
    likes: "3.2k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Graphite Ultimate",
    colors: ["#0f172a", "#1e293b", "#334155", "#475569"],
    likes: "3.0k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Coral Sunset Ultimate",
    colors: ["#9a3412", "#f97316", "#fdba74", "#fed7aa"],
    likes: "3.3k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Deep Emerald Ultimate",
    colors: ["#064e3b", "#059669", "#10b981", "#6ee7b7"],
    likes: "3.5k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Cool Gray Ultimate",
    colors: ["#111827", "#1f2937", "#374151", "#4b5563"],
    likes: "3.1k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Golden Honey Ultimate",
    colors: ["#713f12", "#b45309", "#f59e0b", "#fef3c7"],
    likes: "3.2k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Ocean Depths Ultimate",
    colors: ["#0c4a6e", "#0284c7", "#0ea5e9", "#7dd3fc"],
    likes: "3.6k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Soft Lavender Ultimate",
    colors: ["#5b21b6", "#8b5cf6", "#c4b5fd", "#ede9fe"],
    likes: "3.4k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Dark Chocolate Ultimate",
    colors: ["#451a03", "#78350f", "#d97706", "#fed7aa"],
    likes: "2.9k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Azure Sky Ultimate",
    colors: ["#083344", "#0e7490", "#06b6d4", "#67e8f9"],
    likes: "3.5k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Blush Pink Ultimate",
    colors: ["#831843", "#be185d", "#ec4899", "#f9a8d4"],
    likes: "3.3k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Charcoal Black Ultimate",
    colors: ["#0a0a0a", "#171717", "#262626", "#404040"],
    likes: "3.0k",
    time: "2026-02-28",
    darkText: [false, false, false, false]
  },
  {
    name: "Amber Glow Ultimate",
    colors: ["#713f12", "#b45309", "#f59e0b", "#fef3c7"],
    likes: "3.1k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Deep Azure Ultimate",
    colors: ["#082f49", "#0c4a6e", "#0284c7", "#38bdf8"],
    likes: "3.6k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Rose Quartz Ultimate",
    colors: ["#831843", "#be185d", "#ec4899", "#f9a8d4"],
    likes: "3.4k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Slate Gray Ultimate",
    colors: ["#0f172a", "#1e293b", "#334155", "#475569"],
    likes: "3.2k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Golden Sunset Ultimate",
    colors: ["#92400e", "#d97706", "#fbbf24", "#fef3c7"],
    likes: "3.5k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Ocean Blue Ultimate",
    colors: ["#0c4a6e", "#0369a1", "#0ea5e9", "#7dd3fc"],
    likes: "3.7k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Forest Green Ultimate",
    colors: ["#14532d", "#16a34a", "#86efac", "#dcfce7"],
    likes: "3.3k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Charcoal Dark Ultimate",
    colors: ["#0a0a0a", "#171717", "#262626", "#404040"],
    likes: "3.1k",
    time: "2026-02-28",
    darkText: [false, false, false, false]
  },
  {
    name: "Sunset Gold Ultimate",
    colors: ["#713f12", "#b45309", "#f59e0b", "#fef3c7"],
    likes: "3.4k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Deep Ocean Ultimate",
    colors: ["#083344", "#0e7490", "#06b6d4", "#67e8f9"],
    likes: "3.7k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Soft Blush Ultimate",
    colors: ["#831843", "#be185d", "#ec4899", "#f9a8d4"],
    likes: "3.2k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Modern Slate Ultimate",
    colors: ["#0f172a", "#1e293b", "#334155", "#475569"],
    likes: "3.3k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Warm Golden Ultimate",
    colors: ["#92400e", "#d97706", "#fbbf24", "#fef3c7"],
    likes: "3.5k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Midnight Blue Ultimate",
    colors: ["#1e1b4b", "#312e81", "#4338ca", "#818cf8"],
    likes: "3.6k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Cotton White Ultimate",
    colors: ["#f0f9ff", "#e0f2fe", "#bae6fd", "#7dd3fc"],
    likes: "3.0k",
    time: "2026-02-28",
    darkText: [true, true, true, true]
  },
  {
    name: "Deep Forest Ultimate",
    colors: ["#134e4a", "#0f766e", "#14b8a6", "#5eead4"],
    likes: "3.5k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Stone Gray Ultimate",
    colors: ["#404040", "#525252", "#737373", "#a3a3a3"],
    likes: "2.8k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Coral Blush Ultimate",
    colors: ["#be123c", "#e11d48", "#f43f5e", "#fb7185"],
    likes: "3.2k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Ocean Mist Ultimate",
    colors: ["#082f49", "#0c4a6e", "#0284c7", "#38bdf8"],
    likes: "3.6k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Lavender Dream Ultimate",
    colors: ["#5b21b6", "#7c3aed", "#8b5cf6", "#c4b5fd"],
    likes: "3.4k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Warm Stone Ultimate",
    colors: ["#57534e", "#78716c", "#a8a29e", "#d6d3d1"],
    likes: "2.6k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Electric Blue Ultimate",
    colors: ["#1e1b4b", "#312e81", "#4338ca", "#818cf8"],
    likes: "3.7k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Mint Cream Ultimate",
    colors: ["#f0fdfa", "#ccfbf1", "#5eead4", "#14b8a6"],
    likes: "3.1k",
    time: "2026-02-28",
    darkText: [true, true, true, true]
  },
  {
    name: "Deep Burgundy Ultimate",
    colors: ["#6b1123", "#991b1b", "#dc2626", "#f87171"],
    likes: "3.0k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Cool Steel Ultimate",
    colors: ["#1e293b", "#334155", "#475569", "#64748b"],
    likes: "3.3k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Sunset Coral Ultimate",
    colors: ["#9a3412", "#ea580c", "#fb923c", "#fed7aa"],
    likes: "3.5k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Deep Teal Blue Ultimate",
    colors: ["#115e59", "#0f766e", "#14b8a6", "#5eead4"],
    likes: "3.6k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Soft Gray Ultimate",
    colors: ["#f3f4f6", "#e5e7eb", "#d1d5db", "#9ca3af"],
    likes: "2.7k",
    time: "2026-02-28",
    darkText: [true, true, true, true]
  },
  {
    name: "Royal Indigo Ultimate",
    colors: ["#312e81", "#4338ca", "#6366f1", "#a5b4fc"],
    likes: "3.8k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Forest Moss Ultimate",
    colors: ["#365314", "#65a30d", "#a3e635", "#d9f99d"],
    likes: "2.9k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Dark Charcoal Ultimate",
    colors: ["#0a0a0a", "#171717", "#262626", "#404040"],
    likes: "3.0k",
    time: "2026-02-28",
    darkText: [false, false, false, false]
  },
  {
    name: "Golden Amber Ultimate",
    colors: ["#713f12", "#b45309", "#f59e0b", "#fef3c7"],
    likes: "3.2k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Ocean Deep Blue Ultimate",
    colors: ["#0c4a6e", "#0369a1", "#0ea5e9", "#7dd3fc"],
    likes: "3.7k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Blush Rose Ultimate",
    colors: ["#831843", "#be185d", "#ec4899", "#f9a8d4"],
    likes: "3.3k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Slate Modern Ultimate",
    colors: ["#0f172a", "#1e293b", "#334155", "#475569"],
    likes: "3.1k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Sunflower Yellow Ultimate",
    colors: ["#713f12", "#d97706", "#fbbf24", "#fef3c7"],
    likes: "3.2k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Deep Navy Elite Ultimate",
    colors: ["#1e3a8a", "#3b82f6", "#93c5fd", "#dbeafe"],
    likes: "3.6k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Mint Fresh Elite Ultimate",
    colors: ["#064e3b", "#059669", "#10b981", "#6ee7b7"],
    likes: "3.4k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Graphite Elite Ultimate",
    colors: ["#0f172a", "#1e293b", "#334155", "#475569"],
    likes: "3.2k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Coral Sunset Elite Ultimate",
    colors: ["#9a3412", "#f97316", "#fdba74", "#fed7aa"],
    likes: "3.5k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Deep Emerald Elite Ultimate",
    colors: ["#065f46", "#059669", "#10b981", "#6ee7b7"],
    likes: "3.6k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Cool Gray Elite Ultimate",
    colors: ["#111827", "#1f2937", "#374151", "#4b5563"],
    likes: "3.3k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  // Final 40 Premium Professional Palettes
  {
    name: "Deep Navy Supreme Elite",
    colors: ["#1e3a8a", "#3b82f6", "#93c5fd", "#dbeafe"],
    likes: "3.7k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Mint Green Supreme Elite",
    colors: ["#065f46", "#10b981", "#6ee7b7", "#d1fae5"],
    likes: "3.5k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Graphite Supreme Elite",
    colors: ["#0f172a", "#1e293b", "#334155", "#475569"],
    likes: "3.4k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Coral Sunset Supreme Elite",
    colors: ["#9a3412", "#f97316", "#fdba74", "#fed7aa"],
    likes: "3.6k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Deep Emerald Supreme Elite",
    colors: ["#064e3b", "#059669", "#10b981", "#6ee7b7"],
    likes: "3.7k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Cool Gray Supreme Elite",
    colors: ["#111827", "#1f2937", "#374151", "#4b5563"],
    likes: "3.5k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Golden Honey Supreme Elite",
    colors: ["#713f12", "#b45309", "#f59e0b", "#fef3c7"],
    likes: "3.4k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Ocean Depths Supreme Elite",
    colors: ["#0c4a6e", "#0284c7", "#0ea5e9", "#7dd3fc"],
    likes: "3.8k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Soft Lavender Supreme Elite",
    colors: ["#5b21b6", "#8b5cf6", "#c4b5fd", "#ede9fe"],
    likes: "3.6k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Dark Chocolate Supreme Elite",
    colors: ["#451a03", "#78350f", "#d97706", "#fed7aa"],
    likes: "3.1k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Azure Sky Supreme Elite",
    colors: ["#083344", "#0e7490", "#06b6d4", "#67e8f9"],
    likes: "3.7k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Blush Pink Supreme Elite",
    colors: ["#831843", "#be185d", "#ec4899", "#f9a8d4"],
    likes: "3.5k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Charcoal Black Supreme Elite",
    colors: ["#0a0a0a", "#171717", "#262626", "#404040"],
    likes: "3.2k",
    time: "2026-02-28",
    darkText: [false, false, false, false]
  },
  {
    name: "Amber Glow Supreme Elite",
    colors: ["#713f12", "#b45309", "#f59e0b", "#fef3c7"],
    likes: "3.3k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Deep Azure Supreme Elite",
    colors: ["#082f49", "#0c4a6e", "#0284c7", "#38bdf8"],
    likes: "3.8k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Rose Quartz Supreme Elite",
    colors: ["#831843", "#be185d", "#ec4899", "#f9a8d4"],
    likes: "3.6k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Slate Gray Supreme Elite",
    colors: ["#0f172a", "#1e293b", "#334155", "#475569"],
    likes: "3.4k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Golden Sunset Supreme Elite",
    colors: ["#92400e", "#d97706", "#fbbf24", "#fef3c7"],
    likes: "3.7k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Ocean Blue Supreme Elite",
    colors: ["#0c4a6e", "#0369a1", "#0ea5e9", "#7dd3fc"],
    likes: "3.9k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Forest Green Supreme Elite",
    colors: ["#14532d", "#16a34a", "#86efac", "#dcfce7"],
    likes: "3.5k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Charcoal Dark Supreme Elite",
    colors: ["#0a0a0a", "#171717", "#262626", "#404040"],
    likes: "3.3k",
    time: "2026-02-28",
    darkText: [false, false, false, false]
  },
  {
    name: "Sunset Gold Supreme Elite",
    colors: ["#713f12", "#b45309", "#f59e0b", "#fef3c7"],
    likes: "3.6k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Deep Ocean Supreme Elite",
    colors: ["#083344", "#0e7490", "#06b6d4", "#67e8f9"],
    likes: "3.9k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Soft Blush Supreme Elite",
    colors: ["#831843", "#be185d", "#ec4899", "#f9a8d4"],
    likes: "3.4k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Modern Slate Supreme Elite",
    colors: ["#0f172a", "#1e293b", "#334155", "#475569"],
    likes: "3.5k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Warm Golden Supreme Elite",
    colors: ["#92400e", "#d97706", "#fbbf24", "#fef3c7"],
    likes: "3.7k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Midnight Blue Supreme Elite",
    colors: ["#1e1b4b", "#312e81", "#4338ca", "#818cf8"],
    likes: "3.8k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Cotton White Supreme Elite",
    colors: ["#f0f9ff", "#e0f2fe", "#bae6fd", "#7dd3fc"],
    likes: "3.2k",
    time: "2026-02-28",
    darkText: [true, true, true, true]
  },
  {
    name: "Deep Forest Supreme Elite",
    colors: ["#134e4a", "#0f766e", "#14b8a6", "#5eead4"],
    likes: "3.7k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Stone Gray Supreme Elite",
    colors: ["#404040", "#525252", "#737373", "#a3a3a3"],
    likes: "3.0k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Coral Blush Supreme Elite",
    colors: ["#be123c", "#e11d48", "#f43f5e", "#fb7185"],
    likes: "3.4k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Ocean Mist Supreme Elite",
    colors: ["#082f49", "#0c4a6e", "#0284c7", "#38bdf8"],
    likes: "3.8k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Lavender Dream Supreme Elite",
    colors: ["#5b21b6", "#7c3aed", "#8b5cf6", "#c4b5fd"],
    likes: "3.6k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Warm Stone Supreme Elite",
    colors: ["#57534e", "#78716c", "#a8a29e", "#d6d3d1"],
    likes: "2.8k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Electric Blue Supreme Elite",
    colors: ["#1e1b4b", "#312e81", "#4338ca", "#818cf8"],
    likes: "3.9k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Mint Cream Supreme Elite",
    colors: ["#f0fdfa", "#ccfbf1", "#5eead4", "#14b8a6"],
    likes: "3.3k",
    time: "2026-02-28",
    darkText: [true, true, true, true]
  },
  {
    name: "Deep Burgundy Supreme Elite",
    colors: ["#6b1123", "#991b1b", "#dc2626", "#f87171"],
    likes: "3.2k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  },
  {
    name: "Cool Steel Supreme Elite",
    colors: ["#1e293b", "#334155", "#475569", "#64748b"],
    likes: "3.5k",
    time: "2026-02-28",
    darkText: [false, false, false, true]
  },
  {
    name: "Sunset Coral Supreme Elite",
    colors: ["#9a3412", "#ea580c", "#fb923c", "#fed7aa"],
    likes: "3.7k",
    time: "2026-02-28",
    darkText: [false, true, true, true]
  },
  {
    name: "Deep Teal Blue Supreme Elite",
    colors: ["#115e59", "#0f766e", "#14b8a6", "#5eead4"],
    likes: "3.8k",
    time: "2026-02-28",
    darkText: [false, false, true, true]
  }
];

export default palettes;
