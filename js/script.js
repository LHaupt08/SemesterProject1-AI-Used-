(() => {
  "use strict";

  const cabinetState = {
    mode: "Gameplay",
    randomize: false,
    commandMode: false,
    commandInputs: [],
    matchedSecretCode: null,
    consoleIndex: 0,
    gameIndex: 0,
    clipIndex: 0
  };

  const secretCodes = [
    {
      sequence: ["UP", "UP", "DOWN", "DOWN", "LEFT", "RIGHT", "LEFT", "RIGHT", "A", "S", "X"],
      reward: "life-loss"
    },
    {
      sequence: ["LEFT", "RIGHT", "RIGHT", "RIGHT", "X"],
      reward: "bonus-message"
    },
    {
      sequence: ["DOWN", "LEFT", "A", "LEFT", "UP"],
      reward: "verification-message"
    }
  ];

  const consoles = [
    "Nintendo Switch",
    "Wii U",
    "Wii",
    "Nintendo DS",
    "Web Games"
  ];

  const consoleLogoPaths = {
    "Nintendo Switch": "img/ns-logo.png",
    "Wii U": "img/wii-u-logo.png",
    "Wii": "img/wii-logo-transparent.png",
    "Nintendo DS": "img/ds-logo.webp",
    "Web Games": "img/web-logo.png"
  };

  const gameLogoDirectories = {
    "Wii": "01_Wii_Era",
    "Wii U": "02_Wii_U_Era",
    "Nintendo Switch": "03_Nintendo_Switch",
    "Nintendo DS": "04_Nintendo_DS",
    "Web Games": "05_Web_and_PC"
  };

  const gameLogoAliases = {
    "Super Smash Bros. Brawl (Subspace Emissary)": "super_smash_bros_brawl",
    "Little League World Series Baseball 2009": "little_league_world_series_2009",
    "Paper Mario: The Thousand-Year Door (Remake)": "paper_mario_the_thousand_year_door"
  };

  const gameLogoExtensions = {
    "01_Wii_Era/fishing_resort": "webp",
    "02_Wii_U_Era/minecraft_wii_u_edition": "jpg",
    "02_Wii_U_Era/nes_remix": "jpg",
    "02_Wii_U_Era/super_mario_maker": "webp",
    "03_Nintendo_Switch/mario_kart_8_deluxe": "webp",
    "03_Nintendo_Switch/puyo_puyo_tetris_2": "jpg",
    "03_Nintendo_Switch/sonic_frontiers": "jpg",
    "03_Nintendo_Switch/sonic_mania": "jpg",
    "03_Nintendo_Switch/super_mario_maker_2": "jpg",
    "03_Nintendo_Switch/tomodachi_life_living_the_dream": "webp"
  };

  const gameCatalog = {
    "Wii": [
      ["Sonic and the Black Knight", [["Launch Trailer", "tgRgUpYE9nY"], ["Full Gameplay Walkthrough (No Commentary)", "lnV_Nf9aoA0"]]],
      ["Angry Birds Star Wars", [["Cinematic Trailer", "l6lYFO_tKlE"], ["Full Gameplay Walkthrough (No Commentary)", "IV5DdVbCFyQ"]]],
      ["Rayman Raving Rabbids TV Party", [["Official Trailer", "udvKjuXCgPY"], ["Walkthrough Part 1 (No Commentary)", "6aAMpFXECR0"]]],
      ["SpongeBob's Atlantis SquarePantis", [["Game Trailer", "tnKBSi9VHPE"], ["Full Game Longplay (No Commentary)", "ASPQfPXgjRs"]]],
      ["Skylanders: Spyro's Adventure", [["Launch Trailer", "KuRQMmjLc5A"], ["Full Game Walkthrough (No Commentary)", "bKkI3oGS_x4"]]],
      ["Skylanders Giants", [["Official Trailer", "Qc5U-CYIAiY"], ["Longplay Full Game Walkthrough (No Commentary)", "2OxiZ4Raq_w"]]],
      ["Skylanders SWAP Force", [["Official Trailer", "VHaGAXzmiTg"], ["Longplay Full Game Walkthrough (No Commentary)", "67jjVPVHomU"]]],
      ["Skylanders Trap Team", [["\"The Discovery\" Trailer", "E8T78t9iRjs"], ["Full Game Walkthrough (No Commentary)", "yJkBcKL3cTE"]]],
      ["Skylanders: SuperChargers Racing", [["Wii/3DS Store Trailer", "T4c3ybMtZ4I"], ["Wii HD Gameplay (No Commentary)", "8FX8e8SeH10"]]],
      ["Super Mario Galaxy 2", [["Super Mario Galaxy + Super Mario Galaxy 2 Launch Trailer", "6qR7JU33Ao4"], ["Full Gameplay Walkthrough (No Commentary)", "uGX8u8OGlzc"]]],
      ["New Super Mario Bros. Wii", [["E3 2009 Trailer", "UClhmtBArEs"], ["Playthrough (No Commentary)", "ovax61zfi18"]]],
      ["Wii Sports", [["E3 2006 Trailer", "mBOaO7QTFMQ"], ["No Commentary Full Gameplay Walkthrough (Longplay)", "P0TTxk8MVGI"]]],
      ["Wii Play", [["Official Trailer", "Pu-X1d8i5sg"], ["Full Gameplay Walkthrough (Longplay)", "aF2YcBZm6Zk"]]],
      ["Wii Sports Resort", [["Wii Trailer", "7UqCUf0haRM"], ["Wii Sports Resort (Wii) No Commentary", "OQjaeUpg_Yk"]]],
      ["Wii Play: Motion", [["E3 2011 Trailer", "lAequxh21Sw"], ["Wii Play Motion Full Gameplay Walkthrough (Wii Longplay)", "PVOjH8sfPb0"]]],
      ["Fishing Resort", [["Gameplay Trailer", "_jIaBw_5jxc"], ["Wii Intro + Gameplay (No Commentary)", "3GH--V24JdA"]]],
      ["Go Vacation (Wii)", [["Official E3 Trailer", "vv84LpyWO64"], ["Gameplay Walkthrough Part 1 (No Commentary)", "kYzUsrqSLsg"]]],
      ["Super Smash Bros. Brawl (Subspace Emissary)", [["The Subspace Emissary Trailer", "Mg3lu12_Syg"], ["Subspace Emissary FULL Gameplay Walkthrough - No Commentary", "szzhkCK-o-c"]]],
      ["Mario Strikers Charged", [["Wii Trailer", "J_MWHeuO-6g"], ["Full Game (No Commentary)", "d7mWmXIVzzo"]]],
      ["Mario Kart Wii", [["Official Trailer", "MKHLzFGA8o8"], ["Full Game Walkthrough (No Commentary)", "NqcXcGRWx7w"]]],
      ["Little League World Series Baseball 2009", [["Official Wii/DS Trailer", "c-hiflGHg-s"], ["World Series Prelims Game 1 (No Commentary)", "MrkEuAR1mFU"]]],
      ["Disney Infinity", [["Official Wii Trailer", "-RFfbloh29k"], ["Walkthrough Part 1 (No Commentary)", "0lrrQ1uM3Kw"]]],
      ["Speed Racer: The Videogame", [["Nintendo Wii Trailer", "HTWwhVIb4gc"], ["Walkthrough Part 1 (Wii)", "vCkK9_eBBE8"]]],
      ["Mii Channel", [["Nintendo Wii Mii Channel Trailer", "4pK-t33vxsE"], ["Original Mii Channel Complete Wii Channel Tour", "-Duj6vDGJKA"]]]
    ],
    "Wii U": [
      ["Nintendo Land", [["Wii U Press Conference Trailer", "YwhxXxZqy2E"], ["Wii U Longplay (No Commentary)", "McpivN_ivZc"]]],
      ["Skylanders SuperChargers", [["\"Large and SuperCharged\" Trailer", "RrI51I-zuuk"], ["Full Game Walkthrough (No Commentary)", "OlsHXUe8ogI"]]],
      ["Skylanders Imaginators", [["Gameplay Launch Trailer", "ZXraKTqE7Ck"], ["Full Game Walkthrough (No Commentary)", "0bWjyYxL5Og"]]],
      ["Minecraft: Wii U Edition", [["Official Gameplay Trailer", "AV9Bqba8V1Q"], ["Full Game Playthrough (No Commentary)", "VfyMWeQl--E"]]],
      ["Super Mario Maker", [["E3 2015 Trailer", "ZwO09vJAPDs"], ["Super Mario Maker Wii U - Full Game Walkthrough", "qSZstAHyWQg"]]],
      ["Super Smash Bros. for Wii U", [["Launch Trailer", "nb1m_wyB4bM"], ["Super Smash Bros Wii U Full Tour - No Commentary", "MxkWqdVvV1s"]]],
      ["NES Remix", [["Wii U Trailer", "XxrpKoy1g0Y"], ["Ice Climber Stage 1 (No Commentary)", "-Ogbyg7aHUE"]]],
      ["New Super Mario Bros. U", [["Launch Trailer", "7kD-F48Tdbs"], ["Gameplay (No Commentary)", "cvZC5dsyj8A"]]],
      ["Super Mario 3D World", [["E3 2013 Trailer", "PwwjcfgTksU"], ["Full Game 100% Walkthrough (No Commentary)", "q_onj2zXE5o"]]]
    ],
    "Nintendo Switch": [
      ["Splatoon 3", [["Announcement Trailer", "GUYDXVDLmns"], ["Full Game Walkthrough (No Commentary)", "131f1dRK4wc"]]],
      ["Super Smash Bros. Ultimate", [["Cinematic Trailer", "TUzZKLirkrE"], ["Full Game 100% Walkthrough (World of Light) (No Commentary)", "YH50IP475H8"]]],
      ["Minecraft (Bedrock)", [["Minecraft: Java & Bedrock Edition Official Trailer", "qNMfF9TYETM"], ["Full Game Longplay (No Commentary)", "Qe7270NsTwQ"]]],
      ["Tomodachi Life: Living the Dream", [["Nintendo Direct Trailer", "0Fghz93zCdY"], ["Full Game Walkthrough (No Commentary)", "5TLl79ZqBjo"]]],
      ["Animal Crossing: New Horizons", [["\"Your Island, Your Life!\" Trailer", "5LAKjL3p6Gw"], ["Full Game Walkthrough (No Commentary)", "VG9WGZw6CSg"]]],
      ["Miitopia", [["Launch Trailer", "Yru6HJnkDBw"], ["Full Game Walkthrough (No Commentary)", "wpMInJ5zXqg"]]],
      ["Pokémon Violet", [["Official Trailer", "tfQj1aQz8d8"], ["Full Game Gameplay Walkthrough (No Commentary)", "vTgex_D_Pjk"]]],
      ["Go Vacation (Switch)", [["Announcement Trailer", "lDG_siAbPQE"], ["Part 1 Walkthrough (No Commentary)", "NIJHDnBrdwo"]]],
      ["Super Mario Maker 2", [["Overview Trailer", "CYx9v7Mo94M"], ["Full Game Walkthrough (No Commentary)", "DEZ3a8RnsQQ"]]],
      ["Mario Kart 8 Deluxe", [["Official 96 Courses Showcase Trailer", "ZzC3vaomdIA"], ["Full Game Walkthrough (No Commentary)", "Xrx3c0g5abI"]]],
      ["Puyo Puyo Tetris 2", [["Launch Trailer", "qblxiyxgKX0"], ["Adventure Story Chapter 1 (No Commentary)", "JCTZrnB4N7U"]]],
      ["Super Mario Odyssey", [["E3 2017 Gameplay Trailer", "u-aTPWy9lPw"], ["100% Longplay Full Game Walkthrough No Commentary", "vDwQpTFW2us"]]],
      ["The Legend of Zelda: Tears of the Kingdom", [["Official Trailer #3", "NEX9VYzTSYU"], ["Full Gameplay Walkthrough / No Commentary", "v3CM4vwb2Kc"]]],
      ["Paper Mario: The Origami King", [["Official Gameplay Trailer", "8YEsYcrGBKw"], ["100% Longplay Full Game Walkthrough (No Commentary)", "WiV3KrVTZ8M"]]],
      ["Sonic Mania", [["Launch Trailer", "VYQNnrccbj8"], ["Full Gameplay Walkthrough (No Commentary)", "u3W_ImY0Cg8"]]],
      ["Kirby and the Forgotten Land", [["Official Launch Trailer", "vdg_TnufB1Y"], ["Full Gameplay Walkthrough (No Commentary)", "EihR13YVEls"]]],
      ["Paper Mario: The Thousand-Year Door (Remake)", [["Overview Trailer", "gCV-uTRULn8"], ["Full Game (No Commentary)", "lldx7EC2TRU"]]],
      ["Game Builder Garage", [["Announcement Trailer", "S-2hfyWtgrw"], ["First Game Build Gameplay (No Commentary)", "sTn_6sZPRaA"]]],
      ["Super Mario 3D World + Bowser's Fury", [["Official Trailer 2", "Yboi02C_j74"], ["Bowser's Fury Full Game (No Commentary)", "9Ga7EcQN_0s"]]],
      ["Mario Party Superstars", [["Overview Trailer", "2jEq0F656aY"], ["Full Game Walkthrough (No Commentary)", "G6a_MYVx1gk"]]],
      ["Super Mario Bros. Wonder", [["Launch Trailer", "XvQNlGKNC6o"], ["Full Game Walkthrough (No Commentary)", "MWBOPYSEyrA"]]],
      ["Here Comes Niko!", [["Launch Trailer", "AmhY2LfdUx0"], ["Walkthrough Part 1 (No Commentary)", "2DM45cfRHlc"]]],
      ["Tetris 99", [["Limited Time Event Trailer", "orbhjla8tAI"], ["20 Minutes Of Gameplay | No Commentary | Switch", "yxTNZdirshQ"]]],
      ["Sonic Frontiers", [["Story Trailer", "zDZAbmxP7Yw"], ["Full Gameplay Walkthrough (No Commentary)", "Uaaz8IIbKN4"]]]
    ],
    "Nintendo DS": [
      ["Mario vs. Donkey Kong: Mini-Land Mayhem!", [["E3 Gameplay Trailer", "Ad1wi5uVXXc"], ["Full Longplay (No Commentary)", "Av45TOmEc3M"]]],
      ["Pokémon Pearl", [["Nintendo DS Diamond & Pearl Trailer", "CryM43M1lpg"], ["Full Playthrough (No Commentary)", "ZGJIaFDl_LE"]]],
      ["Nintendogs", [["Nintendo DS Trailer", "gfwvJeSH5CE"], ["30 Minutes of Gameplay (No Commentary)", "-UeJF1ZMxSc"]]]
    ],
    "Web Games": [
      ["TETR.IO", [["Official Game Trailer", "06HwUk0AUKI"], ["Full Gameplay - No Commentary", "TORlI3qH7xQ"]]],
      ["Chess.com", [["GothamChess — The Greatest Chess Game You Have Never Seen", "uqG4tlffbpk"], ["Jynxzi Is Speedrunning Chess (It's Insane)", "A1eIVz_QYsw"]]]
    ]
  };

  const musicCatalog = {
    "Wii": {
      "Sonic and the Black Knight": [["Knight of the Wind — Crush 40", "jixbtOPYVTA"], ["With Me — Sonic and the Black Knight OST", "L9I9qsKJL5s"]],
      "Angry Birds Star Wars": [["Angry Birds Star Wars Music Theme [HQ]", "_Rt0jW3hl8o"], ["Duel of the Fates (Complete Saga Music)", "SqDQBzssbvg"]],
      "Rayman Raving Rabbids TV Party": [["Rayman Raving Rabbids TV Party Full Soundtrack", "XBomiVsy_So"], ["Groove Is In The Heart", "IyFFtsBlSQ8"]],
      "SpongeBob's Atlantis SquarePantis": [["Atlantis SquarePantis Title Screen Theme", "7Zdmztqtf9s"], ["SpongeBob's Atlantis SquarePantis Complete Soundtrack", "32iVXkFLzf0"]],
      "Skylanders: Spyro's Adventure": [["Skylanders Main Theme — Hans Zimmer & Lorne Balfe", "L3iu9LEipmo"], ["Shattered Island — Lorne Balfe", "6XiSG8xDUuk"]],
      "Skylanders Giants": [["Giants Main Theme — Lorne Balfe", "9TELY_S1ls0"], ["Drill-X's Big Rig — Lorne Balfe", "gaK-kwzq7AU"]],
      "Skylanders SWAP Force": [["Main Menu | Skylanders SWAP Force Music", "rRMUAGU-ttg"], ["Woodburrow - Central Plaza 1", "kdxfd5O-IhQ"]],
      "Skylanders Trap Team": [["Main Theme — Lorne Balfe", "kUGglJh3W-I"], ["Skylanders Academy — Lorne Balfe", "RlJZ7J0TgSM"]],
      "Skylanders: SuperChargers Racing": [["Skylanders SuperChargers Racing Full Soundtrack", "qoBgKh-3N08"], ["Cloudbreather's Crag — Main Theme", "_BgMm1bKhT8"]],
      "Super Mario Galaxy 2": [["Sky Station Galaxy — Super Mario Galaxy 2 OST", "Y5uGrLUr_3g"], ["Melty Monster Galaxy — Super Mario Galaxy 2 OST", "rzW1LRnAfMw"]],
      "New Super Mario Bros. Wii": [["Overworld Theme Soundtrack", "R6eF5g_NTvE"], ["Final Boss (Phase 2) (Lava/Giant Bowser)", "Y4LGcw7qgzc"]],
      "Wii Sports": [["Wii Sports Soundtrack (2006) — Main Theme", "MABk5n0gEoE"], ["Wii Sports - Tennis Result Theme", "nVRQJ2i59XE"]],
      "Wii Play": [["Wii Play - Main Theme", "PbYoMpwHq5c"], ["Wii Tanks All Music & Sounds [Remastered]", "o46SB5AKR_s"]],
      "Wii Sports Resort": [["Main Theme - Wii Sports Resort", "_LCrjgw8bvs"], ["Swordplay Showdown - Wii Sports Resort OST", "b-d-mycwR4Q"]],
      "Wii Play: Motion": [["Wii Play Motion - Main Theme/Staff Credits", "bvjyD1wXh_c"], ["Wii Play Motion OST [Shuffled]", "aeZBE2U3b9I"]],
      "Fishing Resort": [["Main Theme - Fishing Resort Wii OST", "BVkCsKzU_ZA"], ["Fishing Resort Wii FULL OST", "qgYg_6qvNpE"]],
      "Go Vacation (Wii)": [["GO VACATION (Wii) Opening Theme \"VACATION\" — Aubrey Ashburn", "1qDv2iKWnhk"], ["Go Vacation OST (Radio Songs from Namco Music Saloon)", "KqQijkDZJG4"]],
      "Super Smash Bros. Brawl (Subspace Emissary)": [["Super Smash Bros: Brawl - Main Theme Extended", "KWA2dOhy7mU"], ["Step: Subspace - Super Smash Bros. Brawl Music", "blNs2Q3ti2I"]],
      "Mario Strikers Charged": [["Mario Strikers Charged Music - Main Menu", "9lDaAaffZqQ"], ["HQ Album: Mario's Theme - Mario Strikers Charged", "pacLYj6l0so"]],
      "Mario Kart Wii": [["Wii Coconut Mall (Mario Kart Wii)", "Ly95hJmlHLU"], ["Rainbow Road - Mario Kart Wii OST", "BjjNdkFGrPI"]],
      "Little League World Series Baseball 2009": [["Little League World Series Baseball 2009 Opening Intro", "gcDC5ko--9w"], ["Little League World Series Baseball 2009 Gameplay Music", "iWdlsznTRAQ"]],
      "Disney Infinity": [["Disney Infinity 3.0 - Toy Box Speedway Main Theme", "Z_d5R0WaVao"], ["Pirates of the Caribbean: Off To Dead Man's Cove!", "tIeG5ZklgQg"]],
      "Speed Racer: The Videogame": [["Speed Racer: The Videogame (PS2/Wii) - FULL OST", "0F0bvBRMqwY"], ["Thunderhead — Michael Giacchino", "DVkgayT6mqk"]],
      "Mii Channel": [["Mii Channel Theme HQ | Wii Music", "eNbw66KCFUc"], ["Mii Channel: Parade - Nintendo Wii Music", "0h-kQ2bOcXA"]]
    },
    "Wii U": {
      "Nintendo Land": [["Main Plaza (Daytime) - Nintendo Land Music", "Rp5NHY-pOqA"], ["The Legend of Zelda Battle Quest: The Grasslands", "csnc789orJI"]],
      "Skylanders SuperChargers": [["Main Theme (Main Menu) | Skylanders SuperChargers Music", "FV1QbTT5hy8"], ["Rift Into Overdrive — Lorne Balfe", "WWfy9PkgF2c"]],
      "Skylanders Imaginators": [["Main Theme / Title Screen | Skylanders Imaginators Music", "HQ4qUi_9YPU"], ["Cradle of Creation - M.A.P. Preview", "vIChspYGNR8"]],
      "Minecraft: Wii U Edition": [["Sweden — C418", "5w3rRFWzjcM"], ["C418 - Subwoofer Lullaby - Minecraft Volume Alpha", "Gpd85y_iTxY"]],
      "Super Mario Maker": [["Super Mario Maker: Title Theme Music", "cX0QCski_ts"], ["Super Mario Maker Music - SMW Ground (Edit)", "8LYlXfkVhMc"]],
      "Super Smash Bros. for Wii U": [["Super Smash Bros. 4: Main Theme", "eWSU8YOa3jU"], ["Super Smash Bros. Wii U OST - Final Destination Version 2", "wamPezvWaBU"]],
      "NES Remix": [["NES Classic Menu Remix Theme", "0oio4ziT-RI"], ["NES Remix Pack OST", "L0pgIwrfrKA"]],
      "New Super Mario Bros. U": [["Acorn Plains Overworld - New Super Mario Bros U - Music", "zbMfK_j7nH4"], ["Athletic Theme - New Super Mario Bros. U", "-SYc_KOkRr0"]],
      "Super Mario 3D World": [["Super Mario 3D World - 1-1 Super Bell Hill", "rXJtWxE_5ts"], ["Super Mario 3D World 2-5 Double Cherry Pass", "Y_ftWcdefP0"]]
    },
    "Nintendo Switch": {
      "Splatoon 3": [["Splatoon 3 – C-Side – Clickbait [In the Studio]", "w2wfDqG1E-o"], ["Calamari Inkantation 3MIX (Feat. DJ Octavio & Deep Cut)", "UnwEna-OmYY"]],
      "Super Smash Bros. Ultimate": [["Super Smash Bros. Ultimate Main Theme - Lifelight", "EhgDibw7vB4"], ["Galeem/Dharkon - Super Smash Bros. Ultimate Music Extended", "Ia4VAHpWbYA"]],
      "Minecraft (Bedrock)": [["Otherside by Lena Raine - One Hour Minecraft Music", "D77gg2DhyYs"], ["Minecraft OST - Pigstep", "R9eC3WBRKeY"]],
      "Tomodachi Life: Living the Dream": [["Mii Maker ~ Tomodachi Life: Living the Dream OST", "fveDgpCFkmk"], ["Island (Night) - Tomodachi Life: Living the Dream", "77qymlaga1I"]],
      "Animal Crossing: New Horizons": [["Animal Crossing: New Horizons Main Theme", "dZQez9N4VRg"], ["Animal Crossing: New Horizons - 5PM (Remix)", "ag-T0R8fYxk"]],
      "Miitopia": [["[Music] Miitopia - Title Screen", "CdYCBfh8I60"], ["Battle: Greenhorne - Miitopia OST", "V6r4T_7KVGc"]],
      "Pokémon Violet": [["Pokémon Scarlet and Violet - Area Zero Theme OST 1 Hour", "W3n83V4Cz_w"], ["Pokemon - Vs. AI Professor Sada/Turo - With Lyrics", "M2Nv3VoFank"]],
      "Go Vacation (Switch)": [["Conversations (Marine Resort Ver.)", "hXRxIu00XY0"], ["Conversations (Snow Resort Ver.)", "to3XUke7OUQ"]],
      "Super Mario Maker 2": [["Title Theme (From \"Super Mario Maker 2\")", "8SrCrolOhJ0"], ["Super Mario Maker 2 Music - SM3DW Ground (Edit) - Multi-Layer Mix", "nIoQsUkbY3o"]],
      "Mario Kart 8 Deluxe": [["Mario Kart Stadium - Mario Kart 8 Deluxe Music", "CfzySA67b8I"], ["Big Blue - Mario Kart 8 Deluxe Music", "QcS6p6Z2fr0"]],
      "Puyo Puyo Tetris 2": [["Puyo Puyo Tetris 2 OST - Main Menu", "F02ANbIL_KU"], ["Title - Puyo Puyo Tetris 2 | Original Soundtrack", "F0aqyLsfkWs"]],
      "Super Mario Odyssey": [["Jump Up, Super Star! - Super Mario Odyssey Song", "gaW-hZUyhZc"], ["Super Mario Odyssey Soundtrack - Steam Gardens (1h)", "nfX93btxWl8"]],
      "The Legend of Zelda: Tears of the Kingdom": [["Main theme | Tears of the Kingdom", "Gofm2u82WeY"], ["Tears of the Kingdom OST - Colgera Boss Theme", "06NMfUTYbXQ"]],
      "Paper Mario: The Origami King": [["Paper Mario: The Origami King — Disco Devil [Temple of Shrooms]", "QK0qrZjkiYE"], ["Autumn Mountain Battle - Paper Mario: The Origami King", "lYv5EO1CUzw"]],
      "Sonic Mania": [["Sonic Mania: Studiopolis Zone Act 1", "Ks1DmR2gfD0"], ["Sonic Mania: Press Garden Zone Act 1", "jSf-oGoYg2k"]],
      "Kirby and the Forgotten Land": [["Running Through the New World (From \"Kirby and the Forgotten Land\")", "U5GtBM85Ja4"], ["Roar of Dedede - Kirby and the Forgotten Land OST [050]", "Y0X0LIRlt_4"]],
      "Paper Mario: The Thousand-Year Door (Remake)": [["Rogueport (Full) | Paper Mario: The Thousand-Year Door OST", "vFjAUV2Gut8"], ["Battle - Doopliss - Paper Mario: The Thousand-Year Door Remake OST", "9acr9_SLn28"]],
      "Game Builder Garage": [["All Lessons Clear! — Game Builder Garage OST", "Gv-a9GAju3A"], ["Game Builder Garage OST - Free Programming", "3hllFZme88o"]],
      "Super Mario 3D World + Bowser's Fury": [["Lake Lapcat (Plessie) (Super Mario 3D World + Bowser's Fury)", "e5do3TWN9pg"], ["Bowser's Fury OST - Fury Bowser (all phases)", "KdlHLYb9vzM"]],
      "Mario Party Superstars": [["Space Land! Mario Party Superstars (Official Soundtrack)", "IJSO4PCIMM8"], ["Woody Woods - Mario Party Superstars", "i5soc3efjfo"]],
      "Super Mario Bros. Wonder": [["Pipe-Rock Plateau | Super Mario Bros. Wonder OST", "NNs4WlOWnvI"], ["Piranha Plants on Parade (Song Level) | Super Mario Bros. Wonder", "fpSE8ESmPbY"]],
      "Here Comes Niko!": [["[Here Comes Niko! OST] Little Gabi (Extended)", "2jz8fVU1Li0"], ["Here Comes Niko! gameplay - Welcome to Hairball City - Part 1", "Dfk8jMj12hg"]],
      "Tetris 99": [["Tetris 99 - Main Theme", "63hoSNvS6Z4"], ["Tetris 99 10 Players Remaining - Extended", "l_xH0_MZJH0"]],
      "Sonic Frontiers": [["Sonic Frontiers OST - \"Undefeatable\"", "3NoKAOTE_ZI"], ["Sonic Frontiers OST - \"I'm Here\"", "vyCYA4iC_Wo"]]
    },
    "Nintendo DS": {
      "Mario vs. Donkey Kong: Mini-Land Mayhem!": [["Title Screen - Mario vs. Donkey Kong: Mini-Land Mayhem!", "uxO_OASAx_U"], ["Coaster Hills - Mario vs. Donkey Kong: Mini-Land Mayhem!", "5eJ7Igl-Jr0"]],
      "Pokémon Pearl": [["Route 201 (Day) (OST Version) - Pokémon Diamond & Pearl", "FwGBdpmljzI"], ["Pokémon Diamond and Pearl - Cynthia Battle Theme (Remix)", "tuADSGLjLB8"]],
      "Nintendogs": [["Bath Time - Nintendogs", "nZndgVRh7pc"], ["Walking the Dog - Nintendogs", "0Pn31q7kxIg"]]
    },
    "Web Games": {
      "TETR.IO": [["TETR.IO - Divine Registration — Dr. Ocelot", "P_ur8A2-gkk"], ["TETR.IO Original Game Soundtrack", "2AQ5c0SzOdM"]],
      "Chess.com": [["Lofi Girl x Chess.com [lofi hip hop]", "EeRfSNx5RhE"], ["Ice in the Veins | World Chess Championship 2026 Anthem", "z4pZrI-GbA8"]]
    }
  };

  function buildVideoCatalog(mode) {
    let firstVideoIndex = 0;
    const games = Object.entries(gameCatalog).flatMap(([consoleName, catalogGames]) =>
      catalogGames.map(([gameTitle, gameplayVideos]) => {
        const consoleMusicCatalog = musicCatalog[consoleName];
        const videos = mode === "Music"
          ? consoleMusicCatalog && consoleMusicCatalog[gameTitle]
          : gameplayVideos;
        if (!videos) throw new Error(`No ${mode.toLowerCase()} videos are configured for "${gameTitle}".`);

        const game = { consoleName, gameTitle, videos, firstVideoIndex };
        firstVideoIndex += videos.length;
        return game;
      })
    );
    const videos = games.flatMap((game, gameIndex) =>
      game.videos.map(([videoTitle, videoId], clipIndex) => ({
        consoleName: game.consoleName,
        gameTitle: game.gameTitle,
        videoTitle,
        videoId,
        gameIndex,
        clipIndex
      }))
    );

    return { games, videos };
  }

  let { games: allGames, videos: allVideos } = buildVideoCatalog(cabinetState.mode);

  const menuToggle = document.getElementById("menuToggle");
  const menuClose = document.getElementById("menuClose");
  const drawer = document.getElementById("sideMenu");
  const toast = document.getElementById("cabinetToast");
  let toastTimer = null;
  let youtubePlayerState = null;
  let youtubeVideoDataRequested = false;
  let youtubePlayerResizeObserver = null;

  function fitYoutubePlayer(crtScreen, iframe) {
    const { width: screenWidth, height: screenHeight } = crtScreen.getBoundingClientRect();
    if (!iframe || !screenWidth || !screenHeight) return;

    const aspectRatio = 16 / 9;
    const playerWidth = Math.max(200 * aspectRatio, screenWidth, screenHeight * aspectRatio);
    const playerHeight = playerWidth / aspectRatio;
    const scale = Math.min(screenWidth / playerWidth, screenHeight / playerHeight, 1);

    iframe.style.inset = "auto";
    iframe.style.left = "50%";
    iframe.style.top = "50%";
    iframe.style.width = `${playerWidth}px`;
    iframe.style.height = `${playerHeight}px`;
    iframe.style.transform = `translate(-50%, -50%) scale(${scale})`;
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("show"), 1400);
  }

  function getUpcomingVideoIds(currentIndex) {
    const upcomingVideoIds = [];
    for (let offset = 1; offset < allVideos.length; offset += 1) {
      const nextIndex = (currentIndex + offset) % allVideos.length;
      upcomingVideoIds.push(allVideos[nextIndex].videoId);
    }

    if (cabinetState.randomize) {
      for (let index = upcomingVideoIds.length - 1; index > 0; index -= 1) {
        const swapIndex = Math.floor(Math.random() * (index + 1));
        [upcomingVideoIds[index], upcomingVideoIds[swapIndex]] =
          [upcomingVideoIds[swapIndex], upcomingVideoIds[index]];
      }
    }

    upcomingVideoIds.push(allVideos[currentIndex].videoId);
    return upcomingVideoIds;
  }

  function getGameLogoPath(consoleName, gameTitle) {
    const directory = gameLogoDirectories[consoleName];
    if (!directory) throw new RangeError(`No logo directory is configured for console "${consoleName}".`);

    const fileName = gameLogoAliases[gameTitle] || gameTitle
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/['’]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "_")
      .replace(/^_|_$/g, "");

    const logoName = `${directory}/${fileName}`;
    const extension = gameLogoExtensions[logoName] || "png";
    return `img/game_logos/${logoName}.${extension}`;
  }

  function updateActiveVideo(video) {
    const consoleIndex = consoles.indexOf(video.consoleName);
    if (consoleIndex === -1) throw new RangeError(`Console "${video.consoleName}" is not configured.`);

    setActiveConsole(consoleIndex);
    cabinetState.gameIndex = video.gameIndex;
    cabinetState.clipIndex = video.clipIndex;

    const consoleLogo = document.getElementById("activeConsoleLogo");
    consoleLogo.src = consoleLogoPaths[video.consoleName];
    consoleLogo.alt = `${video.consoleName} logo`;
    consoleLogo.hidden = false;

    const gameLogo = document.getElementById("activeGameLogo");
    gameLogo.src = getGameLogoPath(video.consoleName, video.gameTitle);
    gameLogo.alt = `${video.gameTitle} logo`;
    gameLogo.hidden = false;
  }

  function playVideo(gameTitle, videoTitle, videoId, videoIndex, consoleName) {
    const crtScreen = document.getElementById("crtScreen");
    const placeholder = crtScreen.querySelector(".placeholder-video");

    let iframe = crtScreen.querySelector(".video-player");
    if (!iframe) {
      iframe = document.createElement("iframe");
      iframe.className = "video-player";
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      iframe.addEventListener("load", () => {
        listenToVideoPlayer(iframe);
        if (cabinetState.commandMode) sendVideoCommand("pauseVideo");
      });
    }

    const upcomingVideoIds = getUpcomingVideoIds(videoIndex);
    const playerParams = new URLSearchParams({
      autoplay: "1",
      controls: "0",
      enablejsapi: "1",
      loop: "1",
      playsinline: "1",
      playlist: upcomingVideoIds.join(","),
      rel: "0"
    });
    if (window.location.origin !== "null") {
      playerParams.set("origin", window.location.origin);
    }
    iframe.title = `${gameTitle}: ${videoTitle}`;
    youtubePlayerState = null;
    youtubeVideoDataRequested = false;
    if (!youtubePlayerResizeObserver) {
      youtubePlayerResizeObserver = new ResizeObserver(() => fitYoutubePlayer(crtScreen, iframe));
      youtubePlayerResizeObserver.observe(crtScreen);
    }
    fitYoutubePlayer(crtScreen, iframe);
    iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?${playerParams}`;
    if (!iframe.parentNode) crtScreen.append(iframe);

    placeholder.hidden = true;
    showToast(`Playing: ${gameTitle}`);
  }

  function playCatalogVideo(index, preserveRandomize = false) {
    if (cabinetState.commandMode) {
      showToast("Pull the randomize lever to resume videos.");
      return;
    }
    const video = allVideos[index];
    if (!video) throw new RangeError(`Video index ${index} is outside the catalog.`);
    if (!preserveRandomize && cabinetState.randomize) {
      cabinetState.randomize = false;
      updateStatus();
    }
    const consoleIndex = consoles.indexOf(video.consoleName);
    if (consoleIndex === -1) throw new RangeError(`Console "${video.consoleName}" is not configured.`);
    updateActiveVideo(video);
    playVideo(video.gameTitle, video.videoTitle, video.videoId, index, video.consoleName);
  }

  function changeGame(direction) {
    const gameIndex = (cabinetState.gameIndex + direction + allGames.length) % allGames.length;
    playCatalogVideo(allGames[gameIndex].firstVideoIndex);
  }

  function changeClip(direction) {
    const game = allGames[cabinetState.gameIndex];
    if (!game) throw new RangeError(`Game index ${cabinetState.gameIndex} is outside the catalog.`);
    const clipIndex = (cabinetState.clipIndex + direction + game.videos.length) % game.videos.length;
    playCatalogVideo(game.firstVideoIndex + clipIndex);
  }

  function getRandomVideoIndex() {
    if (allVideos.length === 0) throw new Error("Cannot choose a random video because the catalog is empty.");
    return Math.floor(Math.random() * allVideos.length);
  }

  function playRandomVideo() {
    playCatalogVideo(getRandomVideoIndex(), true);
  }

  function renderGameCatalog() {
    const consoleList = document.getElementById("consoleList");
    consoleList.textContent = "";
    document.querySelector('[data-panel="games"] h3').textContent =
      cabinetState.mode === "Music" ? "Music Selection" : "Game Selection";

    Object.keys(gameCatalog).forEach(consoleName => {
      const games = allGames.filter(game => game.consoleName === consoleName);
      const consoleItem = document.createElement("details");
      consoleItem.className = "console-item";
      consoleItem.open = true;

      const consoleSummary = document.createElement("summary");
      consoleSummary.textContent = consoleName;
      consoleItem.append(consoleSummary);

      const gameList = document.createElement("ul");
      gameList.className = "game-list";

      games.forEach(({ gameTitle, videos, firstVideoIndex }) => {
        const gameRow = document.createElement("li");
        const gameItem = document.createElement("details");
        gameItem.className = "game-item";

        const gameSummary = document.createElement("summary");
        gameSummary.textContent = gameTitle;
        gameItem.append(gameSummary);

        const videoList = document.createElement("ul");
        videoList.className = "video-list";

        videos.forEach(([videoTitle], clipIndex) => {
          const currentVideoIndex = firstVideoIndex + clipIndex;
          const videoRow = document.createElement("li");
          const videoButton = document.createElement("button");
          videoButton.type = "button";
          videoButton.className = "video-option";
          videoButton.textContent = videoTitle;
          videoButton.addEventListener("click", () => playCatalogVideo(currentVideoIndex));
          videoRow.append(videoButton);
          videoList.append(videoRow);
        });

        gameItem.append(videoList);
        gameRow.append(gameItem);
        gameList.append(gameRow);
      });

      consoleItem.append(gameList);
      consoleList.append(consoleItem);
    });
  }

  function renderManualGameCatalog() {
    const manualGameCatalog = document.getElementById("manualGameCatalog");
    manualGameCatalog.textContent = "";

    Object.entries(gameCatalog).forEach(([consoleName, games]) => {
      const section = document.createElement("section");
      section.className = "manual-game-section";

      const heading = document.createElement("h4");
      heading.textContent = consoleName;
      section.append(heading);

      const gameList = document.createElement("ul");
      gameList.className = "manual-game-list";
      games.forEach(([gameTitle]) => {
        const gameItem = document.createElement("li");
        gameItem.textContent = gameTitle;
        gameList.append(gameItem);
      });

      section.append(gameList);
      manualGameCatalog.append(section);
    });
  }

  renderGameCatalog();
  renderManualGameCatalog();

  function setMenu(open) {
    drawer.classList.toggle("open", open);
    menuToggle.classList.toggle("open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  menuToggle.addEventListener("click", () => setMenu(!drawer.classList.contains("open")));
  menuClose.addEventListener("click", () => setMenu(false));

  const tabButtons = [...document.querySelectorAll(".tab-button")];
  const tabPanels = [...document.querySelectorAll(".tab-panel")];
  let activeTabIndex = 0;

  function switchTab(nextIndex) {
    if (nextIndex === activeTabIndex) return;
    const forward = nextIndex > activeTabIndex;
    const currentPanel = tabPanels[activeTabIndex];
    const nextPanel = tabPanels[nextIndex];

    tabPanels.forEach(panel => panel.classList.remove("enter-right", "exit-left"));
    currentPanel.classList.add(forward ? "exit-left" : "enter-right");
    nextPanel.classList.add("active");
    nextPanel.style.transform = forward ? "translateX(100%)" : "translateX(-100%)";

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        currentPanel.classList.remove("active");
        nextPanel.style.transform = "";
      });
    });

    tabButtons.forEach((button, index) => {
      const active = index === nextIndex;
      button.classList.toggle("active", active);
      button.setAttribute("aria-selected", String(active));
    });
    activeTabIndex = nextIndex;
  }

  tabButtons.forEach((button, index) => button.addEventListener("click", () => switchTab(index)));

  function updateStatus() {
    document.getElementById("powerStatus").textContent = "ON";
    document.getElementById("modeStatus").textContent =
      cabinetState.commandMode ? "Command" : cabinetState.mode;
    document.getElementById("randomStatus").textContent = cabinetState.randomize ? "ON" : "OFF";
  }

  function sendVideoCommand(command) {
    const iframe = document.querySelector("#crtScreen .video-player");
    if (!iframe || !iframe.contentWindow) return;
    iframe.contentWindow.postMessage(
      JSON.stringify({ event: "command", func: command, args: [] }),
      "https://www.youtube-nocookie.com"
    );
  }

  function listenToVideoPlayer(iframe) {
    if (!iframe.contentWindow) return;
    iframe.contentWindow.postMessage(
      JSON.stringify({ event: "listening", id: "cabinet-player", channel: "widget" }),
      "https://www.youtube-nocookie.com"
    );
    iframe.contentWindow.postMessage(
      JSON.stringify({ event: "command", func: "addEventListener", args: ["onStateChange"] }),
      "https://www.youtube-nocookie.com"
    );
  }

  function handleVideoPlayerMessage(event) {
    const iframe = document.querySelector("#crtScreen .video-player");
    if (
      event.origin !== "https://www.youtube-nocookie.com" ||
      !iframe ||
      event.source !== iframe.contentWindow ||
      typeof event.data !== "string"
    ) return;

    let message;
    try {
      message = JSON.parse(event.data);
    } catch (error) {
      if (error instanceof SyntaxError) return;
      throw error;
    }

    if (message.event === "onStateChange") {
      youtubePlayerState = message.info;
      youtubeVideoDataRequested = false;
      if (youtubePlayerState === 1) {
        youtubeVideoDataRequested = true;
        sendVideoCommand("getVideoData");
      }
      return;
    }

    const info = message.info;
    if (
      (message.event !== "initialDelivery" && message.event !== "infoDelivery") ||
      !info
    ) return;

    if (typeof info.playerState === "number") {
      youtubePlayerState = info.playerState;
      if (youtubePlayerState !== 1) youtubeVideoDataRequested = false;
    }
    if (youtubePlayerState !== 1) return;

    const videoId = info.videoData && info.videoData.video_id;
    if (!videoId) {
      if (!youtubeVideoDataRequested) {
        youtubeVideoDataRequested = true;
        sendVideoCommand("getVideoData");
      }
      return;
    }
    youtubeVideoDataRequested = false;
    const video = allVideos.find(item => item.videoId === videoId);
    if (video) updateActiveVideo(video);
  }

  window.addEventListener("message", handleVideoPlayerMessage);

  function renderCommandInputs() {
    const display = document.getElementById("commandInputDisplay");
    const secretCodeReward = cabinetState.matchedSecretCode
      ? cabinetState.matchedSecretCode.reward
      : null;
    const secretCodeMessage = Boolean(secretCodeReward);
    const lifeLost = secretCodeReward === "life-loss";
    const bonusMessage = secretCodeReward === "bonus-message";
    const verificationMessage = secretCodeReward === "verification-message";
    const messageFound = bonusMessage || verificationMessage;
    const lightMode = document.body.classList.contains("light-mode");
    const messageContent = {
      "bonus-message": {
        kicker: "ARCADE TRANSMISSION",
        title: "BONUS ROUND!",
        body: "Your next high score is waiting!"
      },
      "verification-message": {
        kicker: "THEME SHIFT",
        title: lightMode ? "LIGHT MODE" : "DARK MODE",
        body: lightMode ? "Light mode activated!" : "Dark mode restored!"
      }
    }[secretCodeReward] || {
      kicker: "ARCADE TRANSMISSION",
      title: "BONUS ROUND!",
      body: "Your next high score is waiting!"
    };
    const secretCodeTitle = {
      "life-loss": "KONAMI CODE",
      "bonus-message": "BONUS ROUND!",
      "verification-message": lightMode ? "LIGHT MODE" : "DARK MODE"
    }[secretCodeReward];
    const secretCodeDisplay = {
      "life-loss": "You found the secret!",
      "bonus-message": "Your next high score is waiting!",
      "verification-message": lightMode ? "Light mode activated!" : "Dark mode restored!"
    }[secretCodeReward];
    const commandScreen = document.getElementById("commandScreen");
    commandScreen.classList.toggle("secret-code-found", lifeLost);
    commandScreen.classList.toggle("secret-message-found", messageFound);
    commandScreen.classList.toggle("secret-message-with-flyer", bonusMessage);
    document.getElementById("secretScene").setAttribute("aria-hidden", String(!lifeLost));
    const secretMessage = document.getElementById("secretMessage");
    secretMessage.setAttribute("aria-hidden", String(!messageFound));
    document.getElementById("secretMessageKicker").textContent = messageContent.kicker;
    document.getElementById("secretMessageTitle").textContent = messageContent.title;
    document.getElementById("secretMessageBody").textContent = messageContent.body;
    document.getElementById("commandKicker").textContent = secretCodeMessage
      ? "SECRET CODE FOUND"
      : "COMMAND MODE";
    document.getElementById("commandTitle").textContent = secretCodeMessage
      ? secretCodeTitle
      : "INPUT SEQUENCE";
    display.textContent = secretCodeMessage
      ? secretCodeDisplay
      : cabinetState.commandInputs.length
        ? cabinetState.commandInputs.join("  ")
        : "No inputs yet";
    document.getElementById("commandHint").textContent = secretCodeMessage
      ? "PRESS Z TO RESET INPUTS"
      : "JOYSTICK: UP / DOWN / LEFT / RIGHT  A / S / X";
  }

  function enterCommandMode() {
    cabinetState.commandMode = true;
    const crtScreen = document.getElementById("crtScreen");
    crtScreen.classList.add("command-mode");
    document.getElementById("commandScreen").setAttribute("aria-hidden", "false");
    renderCommandInputs();
    sendVideoCommand("pauseVideo");
    updateStatus();
    showToast("Command mode");
  }

  function resetCommandInputs() {
    cabinetState.commandInputs = [];
    cabinetState.matchedSecretCode = null;
    renderCommandInputs();
    showToast("Command inputs reset");
  }

  function exitCommandMode() {
    if (!cabinetState.commandMode) return;
    cabinetState.commandMode = false;
    cabinetState.commandInputs = [];
    cabinetState.matchedSecretCode = null;
    document.getElementById("crtScreen").classList.remove("command-mode");
    document.getElementById("commandScreen").setAttribute("aria-hidden", "true");
    renderCommandInputs();
    updateStatus();
  }

  function recordCommandInput(action) {
    const inputLabels = {
      "prev-game": "UP",
      "next-game": "DOWN",
      "prev-clip": "LEFT",
      "next-clip": "RIGHT",
      "prev-console": "A",
      "next-console": "S",
      mode: "X"
    };
    const input = inputLabels[action];
    if (!input) return false;
    cabinetState.commandInputs.push(input);
    if (!cabinetState.matchedSecretCode) {
      const matchingCode = secretCodes.find(({ sequence }) =>
        cabinetState.commandInputs.length >= sequence.length &&
        cabinetState.commandInputs.slice(-sequence.length).every((value, index) => value === sequence[index])
      );
      if (matchingCode) {
        cabinetState.matchedSecretCode = matchingCode;
        if (matchingCode.reward === "verification-message") {
          document.body.classList.toggle("light-mode");
        }
      }
    }
    renderCommandInputs();
    showToast(`Input: ${input}`);
    return true;
  }

  function animateControl(element, duration = 170) {
    if (!element) return;
    element.classList.add("pressed");
    window.setTimeout(() => element.classList.remove("pressed"), duration);
  }

  function animateJoystick(direction) {
    const joystick = document.getElementById("joystick");
    joystick.classList.remove("up", "down", "left", "right");
    void joystick.offsetWidth;
    joystick.classList.add("pressed", direction);
    window.setTimeout(() => joystick.classList.remove("pressed", direction), 180);
  }

  function setActiveConsole(index) {
    cabinetState.consoleIndex = (index + consoles.length) % consoles.length;
    const name = consoles[cabinetState.consoleIndex];
    document.querySelectorAll(".platform-badge").forEach(badge => {
      badge.classList.toggle("active", badge.dataset.platform === name);
    });
  }

  function changeConsole(direction) {
    const consoleIndex = (cabinetState.consoleIndex + direction + consoles.length) % consoles.length;
    const consoleName = consoles[consoleIndex];
    const firstGame = allGames.find(game => game.consoleName === consoleName);
    if (!firstGame) throw new Error(`No games are configured for console "${consoleName}".`);
    playCatalogVideo(firstGame.firstVideoIndex);
  }

  function prevConsole() {
    changeConsole(1);
  }

  function nextConsole() {
    changeConsole(-1);
  }

  function toggleCommandMode() {
    if (cabinetState.commandMode) {
      resetCommandInputs();
      return;
    }
    enterCommandMode();
  }

  function toggleMode() {
    const nextMode = cabinetState.mode === "Gameplay" ? "Music" : "Gameplay";
    const nextCatalog = buildVideoCatalog(nextMode);
    const game = nextCatalog.games[cabinetState.gameIndex];
    if (!game) throw new RangeError(`Game index ${cabinetState.gameIndex} is outside the catalog.`);
    const clipIndex = Math.min(cabinetState.clipIndex, game.videos.length - 1);

    cabinetState.mode = nextMode;
    allGames = nextCatalog.games;
    allVideos = nextCatalog.videos;
    updateStatus();
    renderGameCatalog();
    playCatalogVideo(game.firstVideoIndex + clipIndex, true);
  }

  function activateRandomize() {
    exitCommandMode();
    cabinetState.randomize = true;
    updateStatus();
    playRandomVideo();
  }

  function actionForKey(key) {
    const normalized = key.toLowerCase();
    return {
      arrowup: "prev-game",
      arrowdown: "next-game",
      arrowleft: "prev-clip",
      arrowright: "next-clip",
      a: "prev-console",
      s: "next-console",
      z: "power",
      x: "mode",
      r: "randomize"
    }[normalized];
  }

  function executeAction(action) {
    if (cabinetState.commandMode) {
      if (action === "power") {
        resetCommandInputs();
        animateControl(document.querySelector('[data-action="power"]'));
        return;
      }
      if (action === "randomize") {
        activateRandomize();
        animateControl(document.querySelector('[data-action="randomize"]'));
        return;
      }
      if (recordCommandInput(action)) {
        if (action === "prev-game") animateJoystick("up");
        if (action === "next-game") animateJoystick("down");
        if (action === "prev-clip") animateJoystick("left");
        if (action === "next-clip") animateJoystick("right");
        if (action === "prev-console") {
          animateControl(document.querySelector('[data-action="prev-console"]'));
        }
        if (action === "next-console") {
          animateControl(document.querySelector('[data-action="next-console"]'));
        }
        if (action === "mode") {
          animateControl(document.querySelector('[data-action="mode"]'));
        }
      }
      return;
    }

    switch (action) {
      case "prev-game":
        changeGame(-1);
        animateJoystick("up");
        break;
      case "next-game":
        changeGame(1);
        animateJoystick("down");
        break;
      case "prev-clip":
        changeClip(-1);
        animateJoystick("left");
        break;
      case "next-clip":
        changeClip(1);
        animateJoystick("right");
        break;
      case "prev-console":
        prevConsole();
        animateControl(document.querySelector('[data-action="prev-console"]'));
        break;
      case "next-console":
        nextConsole();
        animateControl(document.querySelector('[data-action="next-console"]'));
        break;
      case "power":
        toggleCommandMode();
        animateControl(document.querySelector('[data-action="power"]'));
        break;
      case "mode":
        toggleMode();
        animateControl(document.querySelector('[data-action="mode"]'));
        break;
      case "randomize":
        activateRandomize();
        animateControl(document.querySelector('[data-action="randomize"]'));
        break;
    }
  }

  document.querySelectorAll("[data-action]:not(.control-label)").forEach(control => {
    control.addEventListener("click", () => executeAction(control.dataset.action));
  });

  const joystick = document.getElementById("joystick");
  joystick.addEventListener("click", event => {
    const bounds = joystick.getBoundingClientRect();
    const xRatio = (event.clientX - bounds.left) / bounds.width;
    const yRatio = (event.clientY - bounds.top) / bounds.height;
    const horizontalOffset = xRatio - 0.5;
    const verticalOffset = yRatio - 0.5;
    if (Math.max(Math.abs(horizontalOffset), Math.abs(verticalOffset)) < 0.1) return;

    let action;
    if (Math.abs(horizontalOffset) > Math.abs(verticalOffset)) {
      action = horizontalOffset < 0 ? "prev-clip" : "next-clip";
    } else {
      action = verticalOffset < 0 ? "prev-game" : "next-game";
    }
    executeAction(action);
  });

  document.getElementById("powerToggle").addEventListener("click", toggleCommandMode);
  document.getElementById("modeToggle").addEventListener("click", toggleMode);
  document.getElementById("randomToggle").addEventListener("click", activateRandomize);

  document.addEventListener("keydown", event => {
    if (event.repeat) return;
    if (event.target instanceof HTMLSelectElement) return;
    const action = actionForKey(event.key);
    if (!action) return;
    event.preventDefault();
    executeAction(action);
  });

  const manualPages = [...document.querySelectorAll(".manual-page")];
  let manualIndex = 0;

  function showManualPage(index) {
    manualIndex = Math.max(0, Math.min(manualPages.length - 1, index));
    manualPages.forEach((page, i) => page.classList.toggle("active", i === manualIndex));
    const labels = ["Cover", "Page 1", "Page 2", "Page 3", "Game Library"];
    document.getElementById("pageIndicator").textContent =
      `${labels[manualIndex]} / ${manualIndex + 1} of ${manualPages.length}`;
  }

  document.getElementById("prevPage").addEventListener("click", () => showManualPage(manualIndex - 1));
  document.getElementById("nextPage").addEventListener("click", () => showManualPage(manualIndex + 1));

  updateStatus();
  setActiveConsole(0);
  activateRandomize();
})();
