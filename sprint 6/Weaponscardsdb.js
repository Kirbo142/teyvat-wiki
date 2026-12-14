const weapons = [
    {
        name: "Absolution",
        rarity: 5,
        type: "Sword",
        baseAtk: 674,
        substat: "CRIT DMG",
        description: "Rewards changes to the wielder's Bond of Life with more damage.",
        image: "../images/weapons/absolution.png",
        icon: "../images/icons/absolution.png"
    },
    {
        name: "Aquila Favonia",
        rarity: 5,
        type: "Sword",
        baseAtk: 674,
        substat: "Physical DMG Bonus",
        description: "Boosts ATK and heals and strikes back when the wielder takes damage.",
        image: "../images/weapons/aquila-favonia.png",
        icon: "../images/icons/aquila-favonia.png"
    },
    {
        name: "Athame Artis",
        rarity: 5,
        type: "Sword",
        baseAtk: 608,
        substat: "CRIT Rate",
        description: "Strengthens Elemental Bursts and raises the party's ATK.",
        image: "../images/weapons/athame-artis.png",
        icon: "../images/icons/athame-artis.png"
    },
    {
        name: "Azurelight",
        rarity: 5,
        type: "Sword",
        baseAtk: 674,
        substat: "CRIT Rate",
        description: "Skirk's signature sword, which boosts ATK after an Elemental Skill.",
        image: "../images/weapons/azurelight.png",
        icon: "../images/icons/azurelight.png"
    },
    {
        name: "Beyond the Chrysalis",
        rarity: 5,
        type: "Sword",
        baseAtk: 674,
        substat: "CRIT DMG",
        description: "A 5-star sword with CRIT DMG as its second stat.",
        image: "../images/weapons/beyond-the-chrysalis.png",
        icon: "../images/icons/beyond-the-chrysalis.png"
    },
    {
        name: "Exaiphanes Blade",
        rarity: 5,
        type: "Sword",
        baseAtk: 608,
        substat: "CRIT Rate",
        description: "The Traveler's upgradable sword from Snezhnaya.",
        image: "../images/weapons/exaiphanes-blade.png",
        icon: "../images/icons/exaiphanes-blade.png"
    },
    {
        name: "Freedom-Sworn",
        rarity: 5,
        type: "Sword",
        baseAtk: 608,
        substat: "Elemental Mastery",
        description: "A support sword that buffs the party after elemental reactions.",
        image: "../images/weapons/freedom-sworn.png",
        icon: "../images/icons/freedom-sworn.png"
    },
    {
        name: "Haran Geppaku Futsu",
        rarity: 5,
        type: "Sword",
        baseAtk: 608,
        substat: "CRIT Rate",
        description: "Boosts elemental damage and Normal Attacks.",
        image: "../images/weapons/haran-geppaku-futsu.png",
        icon: "../images/icons/haran-geppaku-futsu.png"
    },
    {
        name: "Key of Khaj-Nisut",
        rarity: 5,
        type: "Sword",
        baseAtk: 542,
        substat: "HP",
        description: "Turns Max HP into Elemental Mastery.",
        image: "../images/weapons/key-of-khaj-nisut.png",
        icon: "../images/icons/key-of-khaj-nisut.png"
    },
    {
        name: "Light of Foliar Incision",
        rarity: 5,
        type: "Sword",
        baseAtk: 542,
        substat: "CRIT DMG",
        description: "Adds damage to Normal Attacks and Skills based on Elemental Mastery.",
        image: "../images/weapons/light-of-foliar-incision.png",
        icon: "../images/icons/light-of-foliar-incision.png"
    },
    {
        name: "Lightbearing Moonshard",
        rarity: 5,
        type: "Sword",
        baseAtk: 542,
        substat: "CRIT DMG",
        description: "Zibai's signature sword, which boosts DEF and Lunar-Crystallize damage.",
        image: "../images/weapons/lightbearing-moonshard.png",
        icon: "../images/icons/lightbearing-moonshard.png"
    },
    {
        name: "Mistsplitter Reforged",
        rarity: 5,
        type: "Sword",
        baseAtk: 674,
        substat: "CRIT DMG",
        description: "Builds stacks that increase elemental damage.",
        image: "../images/weapons/mistsplitter-reforged.png",
        icon: "../images/icons/mistsplitter-reforged.png"
    },
    {
        name: "Peak Patrol Song",
        rarity: 5,
        type: "Sword",
        baseAtk: 542,
        substat: "DEF",
        description: "A DEF-based sword that buffs the party's elemental damage.",
        image: "../images/weapons/peak-patrol-song.png",
        icon: "../images/icons/peak-patrol-song.png"
    },
    {
        name: "Primordial Jade Cutter",
        rarity: 5,
        type: "Sword",
        baseAtk: 542,
        substat: "CRIT Rate",
        description: "Increases HP and grants ATK based on it.",
        image: "../images/weapons/primordial-jade-cutter.png",
        icon: "../images/icons/primordial-jade-cutter.png"
    },
    {
        name: "Skyward Blade",
        rarity: 5,
        type: "Sword",
        baseAtk: 608,
        substat: "Energy Recharge",
        description: "Boosts speed and attacks after an Elemental Burst.",
        image: "../images/weapons/skyward-blade.png",
        icon: "../images/icons/skyward-blade.png"
    },
    {
        name: "Splendor of Tranquil Waters",
        rarity: 5,
        type: "Sword",
        baseAtk: 542,
        substat: "CRIT DMG",
        description: "Gains power when the party's HP changes.",
        image: "../images/weapons/splendor-of-tranquil-waters.png",
        icon: "../images/icons/splendor-of-tranquil-waters.png"
    },
    {
        name: "Summit Shaper",
        rarity: 5,
        type: "Sword",
        baseAtk: 608,
        substat: "ATK",
        description: "Stacks ATK on hit and is stronger while shielded.",
        image: "../images/weapons/summit-shaper.png",
        icon: "../images/icons/summit-shaper.png"
    },
    {
        name: "Uraku Misugiri",
        rarity: 5,
        type: "Sword",
        baseAtk: 542,
        substat: "CRIT DMG",
        description: "Boosts Normal Attacks and Elemental Skills, especially with Geo.",
        image: "../images/weapons/uraku-misugiri.png",
        icon: "../images/icons/uraku-misugiri.png"
    },
    {
        name: "Whitelake Frostfeather",
        rarity: 5,
        type: "Sword",
        baseAtk: 674,
        substat: "CRIT Rate",
        description: "Odette's signature sword, which stacks ATK with Elemental Skill hits.",
        image: "../images/weapons/whitelake-frostfeather.png",
        icon: "../images/icons/whitelake-frostfeather.png"
    },
    {
        name: "Amenoma Kageuchi",
        rarity: 4,
        type: "Sword",
        baseAtk: 454,
        substat: "ATK",
        description: "Restores Energy using Succession Seeds.",
        image: "../images/weapons/amenoma-kageuchi.png",
        icon: "../images/icons/amenoma-kageuchi.png"
    },
    {
        name: "Blackcliff Longsword",
        rarity: 4,
        type: "Sword",
        baseAtk: 565,
        substat: "CRIT DMG",
        description: "Increases ATK after defeating enemies.",
        image: "../images/weapons/blackcliff-longsword.png",
        icon: "../images/icons/blackcliff-longsword.png"
    },
    {
        name: "Calamity of Eshu",
        rarity: 4,
        type: "Sword",
        baseAtk: 565,
        substat: "ATK",
        description: "Strengthens Normal and Charged Attacks while shielded.",
        image: "../images/weapons/calamity-of-eshu.png",
        icon: "../images/icons/calamity-of-eshu.png"
    },
    {
        name: "Cinnabar Spindle",
        rarity: 4,
        type: "Sword",
        baseAtk: 454,
        substat: "DEF",
        description: "Adds Elemental Skill damage based on DEF.",
        image: "../images/weapons/cinnabar-spindle.png",
        icon: "../images/icons/cinnabar-spindle.png"
    },
    {
        name: "Emberwell",
        rarity: 4,
        type: "Sword",
        baseAtk: 510,
        substat: "Elemental Mastery",
        description: "A 4-star sword with Elemental Mastery as its second stat.",
        image: "../images/weapons/emberwell.png",
        icon: "../images/icons/emberwell.png"
    },
    {
        name: "Favonius Sword",
        rarity: 4,
        type: "Sword",
        baseAtk: 454,
        substat: "Energy Recharge",
        description: "CRIT hits generate energy particles.",
        image: "../images/weapons/favonius-sword.png",
        icon: "../images/icons/favonius-sword.png"
    },
    {
        name: "Festering Desire",
        rarity: 4,
        type: "Sword",
        baseAtk: 510,
        substat: "Energy Recharge",
        description: "Strengthens the Elemental Skill.",
        image: "../images/weapons/festering-desire.png",
        icon: "../images/icons/festering-desire.png"
    },
    {
        name: "Finale of the Deep",
        rarity: 4,
        type: "Sword",
        baseAtk: 565,
        substat: "ATK",
        description: "Raises ATK and works with Bond of Life.",
        image: "../images/weapons/finale-of-the-deep.png",
        icon: "../images/icons/finale-of-the-deep.png"
    },
    {
        name: "Fleuve Cendre Ferryman",
        rarity: 4,
        type: "Sword",
        baseAtk: 510,
        substat: "Energy Recharge",
        description: "Improves Skill CRIT Rate and Energy Recharge.",
        image: "../images/weapons/fleuve-cendre-ferryman.png",
        icon: "../images/icons/fleuve-cendre-ferryman.png"
    },
    {
        name: "Flute of Ezpitzal",
        rarity: 4,
        type: "Sword",
        baseAtk: 454,
        substat: "DEF",
        description: "Increases DEF after using an Elemental Skill.",
        image: "../images/weapons/flute-of-ezpitzal.png",
        icon: "../images/icons/flute-of-ezpitzal.png"
    },
    {
        name: "Heretic's Molten Blade",
        rarity: 4,
        type: "Sword",
        baseAtk: 510,
        substat: "CRIT Rate",
        description: "A 4-star sword with CRIT Rate as its second stat.",
        image: "../images/weapons/heretics-molten-blade.png",
        icon: "../images/icons/heretics-molten-blade.png"
    },
    {
        name: "Iron Sting",
        rarity: 4,
        type: "Sword",
        baseAtk: 510,
        substat: "Elemental Mastery",
        description: "Elemental damage increases all damage.",
        image: "../images/weapons/iron-sting.png",
        icon: "../images/icons/iron-sting.png"
    },
    {
        name: "Kagotsurube Isshin",
        rarity: 4,
        type: "Sword",
        baseAtk: 510,
        substat: "ATK",
        description: "Releases a gale that deals area damage.",
        image: "../images/weapons/kagotsurube-isshin.png",
        icon: "../images/icons/kagotsurube-isshin.png"
    },
    {
        name: "Lion's Roar",
        rarity: 4,
        type: "Sword",
        baseAtk: 510,
        substat: "ATK",
        description: "Deals more damage to Pyro or Electro affected enemies.",
        image: "../images/weapons/lions-roar.png",
        icon: "../images/icons/lions-roar.png"
    },
    {
        name: "Moonweaver's Dawn",
        rarity: 4,
        type: "Sword",
        baseAtk: 565,
        substat: "ATK",
        description: "A 4-star sword with ATK as its second stat.",
        image: "../images/weapons/moonweavers-dawn.png",
        icon: "../images/icons/moonweavers-dawn.png"
    },
    {
        name: "New Bough",
        rarity: 4,
        type: "Sword",
        baseAtk: 510,
        substat: "CRIT DMG",
        description: "A 4-star sword with CRIT DMG as its second stat.",
        image: "../images/weapons/new-bough.png",
        icon: "../images/icons/new-bough.png"
    },
    {
        name: "Prototype Rancour",
        rarity: 4,
        type: "Sword",
        baseAtk: 565,
        substat: "Physical DMG Bonus",
        description: "Stacks ATK and DEF with attacks.",
        image: "../images/weapons/prototype-rancour.png",
        icon: "../images/icons/prototype-rancour.png"
    },
    {
        name: "Royal Longsword",
        rarity: 4,
        type: "Sword",
        baseAtk: 510,
        substat: "ATK",
        description: "Stacks CRIT Rate until a CRIT hit lands.",
        image: "../images/weapons/royal-longsword.png",
        icon: "../images/icons/royal-longsword.png"
    },
    {
        name: "Sacrificial Sword",
        rarity: 4,
        type: "Sword",
        baseAtk: 454,
        substat: "Energy Recharge",
        description: "Can reset the Elemental Skill cooldown.",
        image: "../images/weapons/sacrificial-sword.png",
        icon: "../images/icons/sacrificial-sword.png"
    },
    {
        name: "Sapwood Blade",
        rarity: 4,
        type: "Sword",
        baseAtk: 565,
        substat: "Energy Recharge",
        description: "Creates a leaf that grants Elemental Mastery.",
        image: "../images/weapons/sapwood-blade.png",
        icon: "../images/icons/sapwood-blade.png"
    },
    {
        name: "Serenity's Call",
        rarity: 4,
        type: "Sword",
        baseAtk: 454,
        substat: "Energy Recharge",
        description: "A 4-star sword with Energy Recharge as its second stat.",
        image: "../images/weapons/serenitys-call.png",
        icon: "../images/icons/serenitys-call.png"
    },
    {
        name: "Silver Light",
        rarity: 4,
        type: "Sword",
        baseAtk: 510,
        substat: "ATK",
        description: "A 4-star sword with ATK as its second stat.",
        image: "../images/weapons/silver-light.png",
        icon: "../images/icons/silver-light.png"
    },
    {
        name: "Sturdy Bone",
        rarity: 4,
        type: "Sword",
        baseAtk: 565,
        substat: "ATK",
        description: "Strengthens Normal Attacks after sprinting.",
        image: "../images/weapons/sturdy-bone.png",
        icon: "../images/icons/sturdy-bone.png"
    },
    {
        name: "Sword of Descension",
        rarity: 4,
        type: "Sword",
        baseAtk: 440,
        substat: "ATK",
        description: "A PlayStation-exclusive sword with an area attack.",
        image: "../images/weapons/sword-of-descension.png",
        icon: "../images/icons/sword-of-descension.png"
    },
    {
        name: "Sword of Narzissenkreuz",
        rarity: 4,
        type: "Sword",
        baseAtk: 510,
        substat: "ATK",
        description: "Releases an energy blast on attacks.",
        image: "../images/weapons/sword-of-narzissenkreuz.png",
        icon: "../images/icons/sword-of-narzissenkreuz.png"
    },
    {
        name: "The Alley Flash",
        rarity: 4,
        type: "Sword",
        baseAtk: 620,
        substat: "Elemental Mastery",
        description: "Increases damage but is disrupted when hit.",
        image: "../images/weapons/the-alley-flash.png",
        icon: "../images/icons/the-alley-flash.png"
    },
    {
        name: "The Black Sword",
        rarity: 4,
        type: "Sword",
        baseAtk: 510,
        substat: "CRIT Rate",
        description: "Boosts and heals through Normal and Charged Attacks.",
        image: "../images/weapons/the-black-sword.png",
        icon: "../images/icons/the-black-sword.png"
    },
    {
        name: "The Dockhand's Assistant",
        rarity: 4,
        type: "Sword",
        baseAtk: 510,
        substat: "HP",
        description: "Healing builds symbols that grant Mastery and Energy.",
        image: "../images/weapons/the-dockhands-assistant.png",
        icon: "../images/icons/the-dockhands-assistant.png"
    },
    {
        name: "The Flute",
        rarity: 4,
        type: "Sword",
        baseAtk: 510,
        substat: "ATK",
        description: "Builds harmonics that release a music attack.",
        image: "../images/weapons/the-flute.png",
        icon: "../images/icons/the-flute.png"
    },
    {
        name: "Toukabou Shigure",
        rarity: 4,
        type: "Sword",
        baseAtk: 510,
        substat: "Elemental Mastery",
        description: "Marks an enemy to deal more damage to it.",
        image: "../images/weapons/toukabou-shigure.png",
        icon: "../images/icons/toukabou-shigure.png"
    },
    {
        name: "Wolf-Fang",
        rarity: 4,
        type: "Sword",
        baseAtk: 510,
        substat: "CRIT Rate",
        description: "Strengthens Elemental Skills and Bursts.",
        image: "../images/weapons/wolf-fang.png",
        icon: "../images/icons/wolf-fang.png"
    },
    {
        name: "Xiphos' Moonlight",
        rarity: 4,
        type: "Sword",
        baseAtk: 510,
        substat: "Elemental Mastery",
        description: "Turns Elemental Mastery into Energy Recharge.",
        image: "../images/weapons/xiphos-moonlight.png",
        icon: "../images/icons/xiphos-moonlight.png"
    },
    {
        name: "Cool Steel",
        rarity: 3,
        type: "Sword",
        baseAtk: 401,
        substat: "ATK",
        description: "Deals more damage to Hydro or Cryo affected enemies.",
        image: "../images/weapons/cool-steel.png",
        icon: "../images/icons/cool-steel.png"
    },
    {
        name: "Dark Iron Sword",
        rarity: 3,
        type: "Sword",
        baseAtk: 401,
        substat: "Elemental Mastery",
        description: "Raises ATK after certain Electro reactions.",
        image: "../images/weapons/dark-iron-sword.png",
        icon: "../images/icons/dark-iron-sword.png"
    },
    {
        name: "Fillet Blade",
        rarity: 3,
        type: "Sword",
        baseAtk: 401,
        substat: "ATK",
        description: "Has a chance to deal extra damage.",
        image: "../images/weapons/fillet-blade.png",
        icon: "../images/icons/fillet-blade.png"
    },
    {
        name: "Harbinger of Dawn",
        rarity: 3,
        type: "Sword",
        baseAtk: 401,
        substat: "CRIT DMG",
        description: "Raises CRIT Rate while HP is high.",
        image: "../images/weapons/harbinger-of-dawn.png",
        icon: "../images/icons/harbinger-of-dawn.png"
    },
    {
        name: "Skyrider Sword",
        rarity: 3,
        type: "Sword",
        baseAtk: 354,
        substat: "Energy Recharge",
        description: "Boosts ATK and speed after an Elemental Burst.",
        image: "../images/weapons/skyrider-sword.png",
        icon: "../images/icons/skyrider-sword.png"
    },
    {
        name: "Traveler's Handy Sword",
        rarity: 3,
        type: "Sword",
        baseAtk: 448,
        substat: "DEF",
        description: "Heals when collecting elemental particles.",
        image: "../images/weapons/travelers-handy-sword.png",
        icon: "../images/icons/travelers-handy-sword.png"
    },
    {
        name: "Silver Sword",
        rarity: 2,
        type: "Sword",
        baseAtk: 243,
        substat: "None",
        description: "A basic two-star sword.",
        image: "../images/weapons/silver-sword.png",
        icon: "../images/icons/silver-sword.png"
    },
    {
        name: "Dull Blade",
        rarity: 1,
        type: "Sword",
        baseAtk: 185,
        substat: "None",
        description: "The basic starter sword.",
        image: "../images/weapons/dull-blade.png",
        icon: "../images/icons/dull-blade.png"
    },
    {
        name: "A Teaspoon of Transcendence",
        rarity: 5,
        type: "Claymore",
        baseAtk: 674,
        substat: "CRIT DMG",
        description: "A 5-star claymore with CRIT DMG as its second stat.",
        image: "../images/weapons/a-teaspoon-of-transcendence.png",
        icon: "../images/icons/a-teaspoon-of-transcendence.png"
    },
    {
        name: "A Thousand Blazing Suns",
        rarity: 5,
        type: "Claymore",
        baseAtk: 741,
        substat: "CRIT Rate",
        description: "A 5-star claymore with CRIT Rate as its second stat.",
        image: "../images/weapons/a-thousand-blazing-suns.png",
        icon: "../images/icons/a-thousand-blazing-suns.png"
    },
    {
        name: "Beacon of the Reed Sea",
        rarity: 5,
        type: "Claymore",
        baseAtk: 608,
        substat: "CRIT Rate",
        description: "A 5-star claymore with CRIT Rate as its second stat.",
        image: "../images/weapons/beacon-of-the-reed-sea.png",
        icon: "../images/icons/beacon-of-the-reed-sea.png"
    },
    {
        name: "Fang of the Mountain King",
        rarity: 5,
        type: "Claymore",
        baseAtk: 741,
        substat: "CRIT Rate",
        description: "A 5-star claymore with CRIT Rate as its second stat.",
        image: "../images/weapons/fang-of-the-mountain-king.png",
        icon: "../images/icons/fang-of-the-mountain-king.png"
    },
    {
        name: "Gest of the Mighty Wolf",
        rarity: 5,
        type: "Claymore",
        baseAtk: 608,
        substat: "CRIT Rate",
        description: "A 5-star claymore with CRIT Rate as its second stat.",
        image: "../images/weapons/gest-of-the-mighty-wolf.png",
        icon: "../images/icons/gest-of-the-mighty-wolf.png"
    },
    {
        name: "Redhorn Stonethresher",
        rarity: 5,
        type: "Claymore",
        baseAtk: 542,
        substat: "CRIT DMG",
        description: "A 5-star claymore with CRIT DMG as its second stat.",
        image: "../images/weapons/redhorn-stonethresher.png",
        icon: "../images/icons/redhorn-stonethresher.png"
    },
    {
        name: "Skyward Pride",
        rarity: 5,
        type: "Claymore",
        baseAtk: 674,
        substat: "Energy Recharge",
        description: "A 5-star claymore with Energy Recharge as its second stat.",
        image: "../images/weapons/skyward-pride.png",
        icon: "../images/icons/skyward-pride.png"
    },
    {
        name: "Song of Broken Pines",
        rarity: 5,
        type: "Claymore",
        baseAtk: 741,
        substat: "Physical DMG Bonus",
        description: "A 5-star claymore with Physical DMG Bonus as its second stat.",
        image: "../images/weapons/song-of-broken-pines.png",
        icon: "../images/icons/song-of-broken-pines.png"
    },
    {
        name: "The Unforged",
        rarity: 5,
        type: "Claymore",
        baseAtk: 608,
        substat: "ATK",
        description: "A 5-star claymore with ATK as its second stat.",
        image: "../images/weapons/the-unforged.png",
        icon: "../images/icons/the-unforged.png"
    },
    {
        name: "Verdict",
        rarity: 5,
        type: "Claymore",
        baseAtk: 674,
        substat: "CRIT Rate",
        description: "A 5-star claymore with CRIT Rate as its second stat.",
        image: "../images/weapons/verdict.png",
        icon: "../images/icons/verdict.png"
    },
    {
        name: "Wolf's Gravestone",
        rarity: 5,
        type: "Claymore",
        baseAtk: 608,
        substat: "ATK",
        description: "A 5-star claymore with ATK as its second stat.",
        image: "../images/weapons/wolfs-gravestone.png",
        icon: "../images/icons/wolfs-gravestone.png"
    },
    {
        name: "Akuoumaru",
        rarity: 4,
        type: "Claymore",
        baseAtk: 510,
        substat: "ATK",
        description: "A 4-star claymore with ATK as its second stat.",
        image: "../images/weapons/akuoumaru.png",
        icon: "../images/icons/akuoumaru.png"
    },
    {
        name: "Blackcliff Slasher",
        rarity: 4,
        type: "Claymore",
        baseAtk: 510,
        substat: "CRIT DMG",
        description: "A 4-star claymore with CRIT DMG as its second stat.",
        image: "../images/weapons/blackcliff-slasher.png",
        icon: "../images/icons/blackcliff-slasher.png"
    },
    {
        name: "Blade of Atonement",
        rarity: 4,
        type: "Claymore",
        baseAtk: 565,
        substat: "ATK",
        description: "A 4-star claymore with ATK as its second stat.",
        image: "../images/weapons/blade-of-atonement.png",
        icon: "../images/icons/blade-of-atonement.png"
    },
    {
        name: "Earth Shaker",
        rarity: 4,
        type: "Claymore",
        baseAtk: 565,
        substat: "ATK",
        description: "A 4-star claymore with ATK as its second stat.",
        image: "../images/weapons/earth-shaker.png",
        icon: "../images/icons/earth-shaker.png"
    },
    {
        name: "Favonius Greatsword",
        rarity: 4,
        type: "Claymore",
        baseAtk: 454,
        substat: "Energy Recharge",
        description: "A 4-star claymore with Energy Recharge as its second stat.",
        image: "../images/weapons/favonius-greatsword.png",
        icon: "../images/icons/favonius-greatsword.png"
    },
    {
        name: "Flame-Forged Insight",
        rarity: 4,
        type: "Claymore",
        baseAtk: 510,
        substat: "Elemental Mastery",
        description: "A 4-star claymore with Elemental Mastery as its second stat.",
        image: "../images/weapons/flame-forged-insight.png",
        icon: "../images/icons/flame-forged-insight.png"
    },
    {
        name: "Forest Regalia",
        rarity: 4,
        type: "Claymore",
        baseAtk: 565,
        substat: "Energy Recharge",
        description: "A 4-star claymore with Energy Recharge as its second stat.",
        image: "../images/weapons/forest-regalia.png",
        icon: "../images/icons/forest-regalia.png"
    },
    {
        name: "Forged by the Golden Melody",
        rarity: 4,
        type: "Claymore",
        baseAtk: 510,
        substat: "CRIT Rate",
        description: "A 4-star claymore with CRIT Rate as its second stat.",
        image: "../images/weapons/forged-by-the-golden-melody.png",
        icon: "../images/icons/forged-by-the-golden-melody.png"
    },
    {
        name: "Fruitful Hook",
        rarity: 4,
        type: "Claymore",
        baseAtk: 565,
        substat: "ATK",
        description: "A 4-star claymore with ATK as its second stat.",
        image: "../images/weapons/fruitful-hook.png",
        icon: "../images/icons/fruitful-hook.png"
    },
    {
        name: "Katsuragikiri Nagamasa",
        rarity: 4,
        type: "Claymore",
        baseAtk: 510,
        substat: "Energy Recharge",
        description: "A 4-star claymore with Energy Recharge as its second stat.",
        image: "../images/weapons/katsuragikiri-nagamasa.png",
        icon: "../images/icons/katsuragikiri-nagamasa.png"
    },
    {
        name: "Lithic Blade",
        rarity: 4,
        type: "Claymore",
        baseAtk: 510,
        substat: "ATK",
        description: "A 4-star claymore with ATK as its second stat.",
        image: "../images/weapons/lithic-blade.png",
        icon: "../images/icons/lithic-blade.png"
    },
    {
        name: "Luxurious Sea-Lord",
        rarity: 4,
        type: "Claymore",
        baseAtk: 454,
        substat: "ATK",
        description: "A 4-star claymore with ATK as its second stat.",
        image: "../images/weapons/luxurious-sea-lord.png",
        icon: "../images/icons/luxurious-sea-lord.png"
    },
    {
        name: "Mailed Flower",
        rarity: 4,
        type: "Claymore",
        baseAtk: 565,
        substat: "Elemental Mastery",
        description: "A 4-star claymore with Elemental Mastery as its second stat.",
        image: "../images/weapons/mailed-flower.png",
        icon: "../images/icons/mailed-flower.png"
    },
    {
        name: "Makhaira Aquamarine",
        rarity: 4,
        type: "Claymore",
        baseAtk: 510,
        substat: "Elemental Mastery",
        description: "A 4-star claymore with Elemental Mastery as its second stat.",
        image: "../images/weapons/makhaira-aquamarine.png",
        icon: "../images/icons/makhaira-aquamarine.png"
    },
    {
        name: "Master Key",
        rarity: 4,
        type: "Claymore",
        baseAtk: 454,
        substat: "Energy Recharge",
        description: "A 4-star claymore with Energy Recharge as its second stat.",
        image: "../images/weapons/master-key.png",
        icon: "../images/icons/master-key.png"
    },
    {
        name: "Portable Power Saw",
        rarity: 4,
        type: "Claymore",
        baseAtk: 454,
        substat: "HP",
        description: "A 4-star claymore with HP as its second stat.",
        image: "../images/weapons/portable-power-saw.png",
        icon: "../images/icons/portable-power-saw.png"
    },
    {
        name: "Prototype Archaic",
        rarity: 4,
        type: "Claymore",
        baseAtk: 565,
        substat: "ATK",
        description: "A 4-star claymore with ATK as its second stat.",
        image: "../images/weapons/prototype-archaic.png",
        icon: "../images/icons/prototype-archaic.png"
    },
    {
        name: "Rainslasher",
        rarity: 4,
        type: "Claymore",
        baseAtk: 510,
        substat: "Elemental Mastery",
        description: "A 4-star claymore with Elemental Mastery as its second stat.",
        image: "../images/weapons/rainslasher.png",
        icon: "../images/icons/rainslasher.png"
    },
    {
        name: "Royal Greatsword",
        rarity: 4,
        type: "Claymore",
        baseAtk: 565,
        substat: "ATK",
        description: "A 4-star claymore with ATK as its second stat.",
        image: "../images/weapons/royal-greatsword.png",
        icon: "../images/icons/royal-greatsword.png"
    },
    {
        name: "Sacrificial Greatsword",
        rarity: 4,
        type: "Claymore",
        baseAtk: 565,
        substat: "Energy Recharge",
        description: "A 4-star claymore with Energy Recharge as its second stat.",
        image: "../images/weapons/sacrificial-greatsword.png",
        icon: "../images/icons/sacrificial-greatsword.png"
    },
    {
        name: "Serpent Spine",
        rarity: 4,
        type: "Claymore",
        baseAtk: 510,
        substat: "CRIT Rate",
        description: "A 4-star claymore with CRIT Rate as its second stat.",
        image: "../images/weapons/serpent-spine.png",
        icon: "../images/icons/serpent-spine.png"
    },
    {
        name: "Snow-Tombed Starsilver",
        rarity: 4,
        type: "Claymore",
        baseAtk: 565,
        substat: "Physical DMG Bonus",
        description: "A 4-star claymore with Physical DMG Bonus as its second stat.",
        image: "../images/weapons/snow-tombed-starsilver.png",
        icon: "../images/icons/snow-tombed-starsilver.png"
    },
    {
        name: "Talking Stick",
        rarity: 4,
        type: "Claymore",
        baseAtk: 565,
        substat: "CRIT Rate",
        description: "A 4-star claymore with CRIT Rate as its second stat.",
        image: "../images/weapons/talking-stick.png",
        icon: "../images/icons/talking-stick.png"
    },
    {
        name: "The Bell",
        rarity: 4,
        type: "Claymore",
        baseAtk: 510,
        substat: "HP",
        description: "A 4-star claymore with HP as its second stat.",
        image: "../images/weapons/the-bell.png",
        icon: "../images/icons/the-bell.png"
    },
    {
        name: "Tidal Shadow",
        rarity: 4,
        type: "Claymore",
        baseAtk: 510,
        substat: "ATK",
        description: "A 4-star claymore with ATK as its second stat.",
        image: "../images/weapons/tidal-shadow.png",
        icon: "../images/icons/tidal-shadow.png"
    },
    {
        name: "Ultimate Overlord's Mega Magic Sword",
        rarity: 4,
        type: "Claymore",
        baseAtk: 565,
        substat: "Energy Recharge",
        description: "A 4-star claymore with Energy Recharge as its second stat.",
        image: "../images/weapons/ultimate-overlords-mega-magic-sword.png",
        icon: "../images/icons/ultimate-overlords-mega-magic-sword.png"
    },
    {
        name: "Whiteblind",
        rarity: 4,
        type: "Claymore",
        baseAtk: 510,
        substat: "DEF",
        description: "A 4-star claymore with DEF as its second stat.",
        image: "../images/weapons/whiteblind.png",
        icon: "../images/icons/whiteblind.png"
    },
    {
        name: "Bloodtainted Greatsword",
        rarity: 3,
        type: "Claymore",
        baseAtk: 354,
        substat: "Elemental Mastery",
        description: "A 3-star claymore with Elemental Mastery as its second stat.",
        image: "../images/weapons/bloodtainted-greatsword.png",
        icon: "../images/icons/bloodtainted-greatsword.png"
    },
    {
        name: "Debate Club",
        rarity: 3,
        type: "Claymore",
        baseAtk: 401,
        substat: "ATK",
        description: "A 3-star claymore with ATK as its second stat.",
        image: "../images/weapons/debate-club.png",
        icon: "../images/icons/debate-club.png"
    },
    {
        name: "Ferrous Shadow",
        rarity: 3,
        type: "Claymore",
        baseAtk: 401,
        substat: "HP",
        description: "A 3-star claymore with HP as its second stat.",
        image: "../images/weapons/ferrous-shadow.png",
        icon: "../images/icons/ferrous-shadow.png"
    },
    {
        name: "Skyrider Greatsword",
        rarity: 3,
        type: "Claymore",
        baseAtk: 401,
        substat: "Physical DMG Bonus",
        description: "A 3-star claymore with Physical DMG Bonus as its second stat.",
        image: "../images/weapons/skyrider-greatsword.png",
        icon: "../images/icons/skyrider-greatsword.png"
    },
    {
        name: "White Iron Greatsword",
        rarity: 3,
        type: "Claymore",
        baseAtk: 401,
        substat: "DEF",
        description: "A 3-star claymore with DEF as its second stat.",
        image: "../images/weapons/white-iron-greatsword.png",
        icon: "../images/icons/white-iron-greatsword.png"
    },
    {
        name: "Old Merc's Pal",
        rarity: 2,
        type: "Claymore",
        baseAtk: 243,
        substat: "None",
        description: "A 2-star claymore without a second stat.",
        image: "../images/weapons/old-mercs-pal.png",
        icon: "../images/icons/old-mercs-pal.png"
    },
    {
        name: "Waster Greatsword",
        rarity: 1,
        type: "Claymore",
        baseAtk: 185,
        substat: "None",
        description: "A 1-star claymore without a second stat.",
        image: "../images/weapons/waster-greatsword.png",
        icon: "../images/icons/waster-greatsword.png"
    },
    {
        name: "Bloodsoaked Ruins",
        rarity: 5,
        type: "Polearm",
        baseAtk: 674,
        substat: "CRIT Rate",
        description: "A 5-star polearm with CRIT Rate as its second stat.",
        image: "../images/weapons/bloodsoaked-ruins.png",
        icon: "../images/icons/bloodsoaked-ruins.png"
    },
    {
        name: "Calamity Queller",
        rarity: 5,
        type: "Polearm",
        baseAtk: 741,
        substat: "ATK",
        description: "A 5-star polearm with ATK as its second stat.",
        image: "../images/weapons/calamity-queller.png",
        icon: "../images/icons/calamity-queller.png"
    },
    {
        name: "Crimson Moon's Semblance",
        rarity: 5,
        type: "Polearm",
        baseAtk: 674,
        substat: "CRIT Rate",
        description: "A 5-star polearm with CRIT Rate as its second stat.",
        image: "../images/weapons/crimson-moons-semblance.png",
        icon: "../images/icons/crimson-moons-semblance.png"
    },
    {
        name: "Disaster and Remorse",
        rarity: 5,
        type: "Polearm",
        baseAtk: 674,
        substat: "CRIT Rate",
        description: "A 5-star polearm with CRIT Rate as its second stat.",
        image: "../images/weapons/disaster-and-remorse.png",
        icon: "../images/icons/disaster-and-remorse.png"
    },
    {
        name: "Engulfing Lightning",
        rarity: 5,
        type: "Polearm",
        baseAtk: 608,
        substat: "Energy Recharge",
        description: "A 5-star polearm with Energy Recharge as its second stat.",
        image: "../images/weapons/engulfing-lightning.png",
        icon: "../images/icons/engulfing-lightning.png"
    },
    {
        name: "Fractured Halo",
        rarity: 5,
        type: "Polearm",
        baseAtk: 608,
        substat: "CRIT DMG",
        description: "A 5-star polearm with CRIT DMG as its second stat.",
        image: "../images/weapons/fractured-halo.png",
        icon: "../images/icons/fractured-halo.png"
    },
    {
        name: "Lumidouce Elegy",
        rarity: 5,
        type: "Polearm",
        baseAtk: 608,
        substat: "CRIT Rate",
        description: "A 5-star polearm with CRIT Rate as its second stat.",
        image: "../images/weapons/lumidouce-elegy.png",
        icon: "../images/icons/lumidouce-elegy.png"
    },
    {
        name: "Primordial Jade Winged-Spear",
        rarity: 5,
        type: "Polearm",
        baseAtk: 674,
        substat: "CRIT Rate",
        description: "A 5-star polearm with CRIT Rate as its second stat.",
        image: "../images/weapons/primordial-jade-winged-spear.png",
        icon: "../images/icons/primordial-jade-winged-spear.png"
    },
    {
        name: "Skyward Spine",
        rarity: 5,
        type: "Polearm",
        baseAtk: 674,
        substat: "Energy Recharge",
        description: "A 5-star polearm with Energy Recharge as its second stat.",
        image: "../images/weapons/skyward-spine.png",
        icon: "../images/icons/skyward-spine.png"
    },
    {
        name: "Staff of Homa",
        rarity: 5,
        type: "Polearm",
        baseAtk: 608,
        substat: "CRIT DMG",
        description: "A 5-star polearm with CRIT DMG as its second stat.",
        image: "../images/weapons/staff-of-homa.png",
        icon: "../images/icons/staff-of-homa.png"
    },
    {
        name: "Staff of the Scarlet Sands",
        rarity: 5,
        type: "Polearm",
        baseAtk: 542,
        substat: "CRIT Rate",
        description: "A 5-star polearm with CRIT Rate as its second stat.",
        image: "../images/weapons/staff-of-the-scarlet-sands.png",
        icon: "../images/icons/staff-of-the-scarlet-sands.png"
    },
    {
        name: "Symphonist of Scents",
        rarity: 5,
        type: "Polearm",
        baseAtk: 608,
        substat: "CRIT DMG",
        description: "A 5-star polearm with CRIT DMG as its second stat.",
        image: "../images/weapons/symphonist-of-scents.png",
        icon: "../images/icons/symphonist-of-scents.png"
    },
    {
        name: "Vortex Vanquisher",
        rarity: 5,
        type: "Polearm",
        baseAtk: 608,
        substat: "ATK",
        description: "A 5-star polearm with ATK as its second stat.",
        image: "../images/weapons/vortex-vanquisher.png",
        icon: "../images/icons/vortex-vanquisher.png"
    },
    {
        name: "Ballad of the Fjords",
        rarity: 4,
        type: "Polearm",
        baseAtk: 510,
        substat: "CRIT Rate",
        description: "A 4-star polearm with CRIT Rate as its second stat.",
        image: "../images/weapons/ballad-of-the-fjords.png",
        icon: "../images/icons/ballad-of-the-fjords.png"
    },
    {
        name: "Blackcliff Pole",
        rarity: 4,
        type: "Polearm",
        baseAtk: 510,
        substat: "CRIT DMG",
        description: "A 4-star polearm with CRIT DMG as its second stat.",
        image: "../images/weapons/blackcliff-pole.png",
        icon: "../images/icons/blackcliff-pole.png"
    },
    {
        name: "Crescent Pike",
        rarity: 4,
        type: "Polearm",
        baseAtk: 565,
        substat: "Physical DMG Bonus",
        description: "A 4-star polearm with Physical DMG Bonus as its second stat.",
        image: "../images/weapons/crescent-pike.png",
        icon: "../images/icons/crescent-pike.png"
    },
    {
        name: "Deathmatch",
        rarity: 4,
        type: "Polearm",
        baseAtk: 454,
        substat: "CRIT Rate",
        description: "A 4-star polearm with CRIT Rate as its second stat.",
        image: "../images/weapons/deathmatch.png",
        icon: "../images/icons/deathmatch.png"
    },
    {
        name: "Dialogues of the Desert Sages",
        rarity: 4,
        type: "Polearm",
        baseAtk: 510,
        substat: "HP",
        description: "A 4-star polearm with HP as its second stat.",
        image: "../images/weapons/dialogues-of-the-desert-sages.png",
        icon: "../images/icons/dialogues-of-the-desert-sages.png"
    },
    {
        name: "Dragon's Bane",
        rarity: 4,
        type: "Polearm",
        baseAtk: 454,
        substat: "Elemental Mastery",
        description: "A 4-star polearm with Elemental Mastery as its second stat.",
        image: "../images/weapons/dragons-bane.png",
        icon: "../images/icons/dragons-bane.png"
    },
    {
        name: "Dragonspine Spear",
        rarity: 4,
        type: "Polearm",
        baseAtk: 454,
        substat: "Physical DMG Bonus",
        description: "A 4-star polearm with Physical DMG Bonus as its second stat.",
        image: "../images/weapons/dragonspine-spear.png",
        icon: "../images/icons/dragonspine-spear.png"
    },
    {
        name: "Favonius Lance",
        rarity: 4,
        type: "Polearm",
        baseAtk: 565,
        substat: "Energy Recharge",
        description: "A 4-star polearm with Energy Recharge as its second stat.",
        image: "../images/weapons/favonius-lance.png",
        icon: "../images/icons/favonius-lance.png"
    },
    {
        name: "Footprint of the Rainbow",
        rarity: 4,
        type: "Polearm",
        baseAtk: 510,
        substat: "DEF",
        description: "A 4-star polearm with DEF as its second stat.",
        image: "../images/weapons/footprint-of-the-rainbow.png",
        icon: "../images/icons/footprint-of-the-rainbow.png"
    },
    {
        name: "Frostbreath",
        rarity: 4,
        type: "Polearm",
        baseAtk: 510,
        substat: "Energy Recharge",
        description: "A 4-star polearm with Energy Recharge as its second stat.",
        image: "../images/weapons/frostbreath.png",
        icon: "../images/icons/frostbreath.png"
    },
    {
        name: "Kitain Cross Spear",
        rarity: 4,
        type: "Polearm",
        baseAtk: 565,
        substat: "Elemental Mastery",
        description: "A 4-star polearm with Elemental Mastery as its second stat.",
        image: "../images/weapons/kitain-cross-spear.png",
        icon: "../images/icons/kitain-cross-spear.png"
    },
    {
        name: "Lithic Spear",
        rarity: 4,
        type: "Polearm",
        baseAtk: 565,
        substat: "ATK",
        description: "A 4-star polearm with ATK as its second stat.",
        image: "../images/weapons/lithic-spear.png",
        icon: "../images/icons/lithic-spear.png"
    },
    {
        name: "Missive Windspear",
        rarity: 4,
        type: "Polearm",
        baseAtk: 510,
        substat: "ATK",
        description: "A 4-star polearm with ATK as its second stat.",
        image: "../images/weapons/missive-windspear.png",
        icon: "../images/icons/missive-windspear.png"
    },
    {
        name: "Moonpiercer",
        rarity: 4,
        type: "Polearm",
        baseAtk: 565,
        substat: "Elemental Mastery",
        description: "A 4-star polearm with Elemental Mastery as its second stat.",
        image: "../images/weapons/moonpiercer.png",
        icon: "../images/icons/moonpiercer.png"
    },
    {
        name: "Mountain-Bracing Bolt",
        rarity: 4,
        type: "Polearm",
        baseAtk: 565,
        substat: "Energy Recharge",
        description: "A 4-star polearm with Energy Recharge as its second stat.",
        image: "../images/weapons/mountain-bracing-bolt.png",
        icon: "../images/icons/mountain-bracing-bolt.png"
    },
    {
        name: "Prospector's Drill",
        rarity: 4,
        type: "Polearm",
        baseAtk: 565,
        substat: "ATK",
        description: "A 4-star polearm with ATK as its second stat.",
        image: "../images/weapons/prospectors-drill.png",
        icon: "../images/icons/prospectors-drill.png"
    },
    {
        name: "Prospector's Shovel",
        rarity: 4,
        type: "Polearm",
        baseAtk: 510,
        substat: "ATK",
        description: "A 4-star polearm with ATK as its second stat.",
        image: "../images/weapons/prospectors-shovel.png",
        icon: "../images/icons/prospectors-shovel.png"
    },
    {
        name: "Prototype Starglitter",
        rarity: 4,
        type: "Polearm",
        baseAtk: 510,
        substat: "Energy Recharge",
        description: "A 4-star polearm with Energy Recharge as its second stat.",
        image: "../images/weapons/prototype-starglitter.png",
        icon: "../images/icons/prototype-starglitter.png"
    },
    {
        name: "Rightful Reward",
        rarity: 4,
        type: "Polearm",
        baseAtk: 565,
        substat: "HP",
        description: "A 4-star polearm with HP as its second stat.",
        image: "../images/weapons/rightful-reward.png",
        icon: "../images/icons/rightful-reward.png"
    },
    {
        name: "Royal Spear",
        rarity: 4,
        type: "Polearm",
        baseAtk: 565,
        substat: "ATK",
        description: "A 4-star polearm with ATK as its second stat.",
        image: "../images/weapons/royal-spear.png",
        icon: "../images/icons/royal-spear.png"
    },
    {
        name: "Sacrificer's Staff",
        rarity: 4,
        type: "Polearm",
        baseAtk: 620,
        substat: "CRIT Rate",
        description: "A 4-star polearm with CRIT Rate as its second stat.",
        image: "../images/weapons/sacrificers-staff.png",
        icon: "../images/icons/sacrificers-staff.png"
    },
    {
        name: "Song of the Vigil",
        rarity: 4,
        type: "Polearm",
        baseAtk: 565,
        substat: "Elemental Mastery",
        description: "A 4-star polearm with Elemental Mastery as its second stat.",
        image: "../images/weapons/song-of-the-vigil.png",
        icon: "../images/icons/song-of-the-vigil.png"
    },
    {
        name: "Tamayuratei no Ohanashi",
        rarity: 4,
        type: "Polearm",
        baseAtk: 565,
        substat: "Energy Recharge",
        description: "A 4-star polearm with Energy Recharge as its second stat.",
        image: "../images/weapons/tamayuratei-no-ohanashi.png",
        icon: "../images/icons/tamayuratei-no-ohanashi.png"
    },
    {
        name: "The Catch",
        rarity: 4,
        type: "Polearm",
        baseAtk: 510,
        substat: "Energy Recharge",
        description: "A 4-star polearm with Energy Recharge as its second stat.",
        image: "../images/weapons/the-catch.png",
        icon: "../images/icons/the-catch.png"
    },
    {
        name: "Wavebreaker's Fin",
        rarity: 4,
        type: "Polearm",
        baseAtk: 620,
        substat: "ATK",
        description: "A 4-star polearm with ATK as its second stat.",
        image: "../images/weapons/wavebreakers-fin.png",
        icon: "../images/icons/wavebreakers-fin.png"
    },
    {
        name: "Black Tassel",
        rarity: 3,
        type: "Polearm",
        baseAtk: 354,
        substat: "HP",
        description: "A 3-star polearm with HP as its second stat.",
        image: "../images/weapons/black-tassel.png",
        icon: "../images/icons/black-tassel.png"
    },
    {
        name: "Halberd",
        rarity: 3,
        type: "Polearm",
        baseAtk: 448,
        substat: "ATK",
        description: "A 3-star polearm with ATK as its second stat.",
        image: "../images/weapons/halberd.png",
        icon: "../images/icons/halberd.png"
    },
    {
        name: "White Tassel",
        rarity: 3,
        type: "Polearm",
        baseAtk: 401,
        substat: "CRIT Rate",
        description: "A 3-star polearm with CRIT Rate as its second stat.",
        image: "../images/weapons/white-tassel.png",
        icon: "../images/icons/white-tassel.png"
    },
    {
        name: "Iron Point",
        rarity: 2,
        type: "Polearm",
        baseAtk: 243,
        substat: "None",
        description: "A 2-star polearm without a second stat.",
        image: "../images/weapons/iron-point.png",
        icon: "../images/icons/iron-point.png"
    },
    {
        name: "Beginner's Protector",
        rarity: 1,
        type: "Polearm",
        baseAtk: 185,
        substat: "None",
        description: "A 1-star polearm without a second stat.",
        image: "../images/weapons/beginners-protector.png",
        icon: "../images/icons/beginners-protector.png"
    },
    {
        name: "Amos' Bow",
        rarity: 5,
        type: "Bow",
        baseAtk: 608,
        substat: "ATK",
        description: "A 5-star bow with ATK as its second stat.",
        image: "../images/weapons/amos-bow.png",
        icon: "../images/icons/amos-bow.png"
    },
    {
        name: "Aqua Simulacra",
        rarity: 5,
        type: "Bow",
        baseAtk: 542,
        substat: "CRIT DMG",
        description: "A 5-star bow with CRIT DMG as its second stat.",
        image: "../images/weapons/aqua-simulacra.png",
        icon: "../images/icons/aqua-simulacra.png"
    },
    {
        name: "Astral Vulture's Crimson Plumage",
        rarity: 5,
        type: "Bow",
        baseAtk: 608,
        substat: "CRIT DMG",
        description: "A 5-star bow with CRIT DMG as its second stat.",
        image: "../images/weapons/astral-vultures-crimson-plumage.png",
        icon: "../images/icons/astral-vultures-crimson-plumage.png"
    },
    {
        name: "Elegy for the End",
        rarity: 5,
        type: "Bow",
        baseAtk: 608,
        substat: "Energy Recharge",
        description: "A 5-star bow with Energy Recharge as its second stat.",
        image: "../images/weapons/elegy-for-the-end.png",
        icon: "../images/icons/elegy-for-the-end.png"
    },
    {
        name: "Golden Frostbound Oath",
        rarity: 5,
        type: "Bow",
        baseAtk: 542,
        substat: "CRIT DMG",
        description: "A 5-star bow with CRIT DMG as its second stat.",
        image: "../images/weapons/golden-frostbound-oath.png",
        icon: "../images/icons/golden-frostbound-oath.png"
    },
    {
        name: "Hunter's Path",
        rarity: 5,
        type: "Bow",
        baseAtk: 542,
        substat: "CRIT Rate",
        description: "A 5-star bow with CRIT Rate as its second stat.",
        image: "../images/weapons/hunters-path.png",
        icon: "../images/icons/hunters-path.png"
    },
    {
        name: "Polar Star",
        rarity: 5,
        type: "Bow",
        baseAtk: 608,
        substat: "CRIT Rate",
        description: "A 5-star bow with CRIT Rate as its second stat.",
        image: "../images/weapons/polar-star.png",
        icon: "../images/icons/polar-star.png"
    },
    {
        name: "Silvershower Heartstrings",
        rarity: 5,
        type: "Bow",
        baseAtk: 542,
        substat: "HP",
        description: "A 5-star bow with HP as its second stat.",
        image: "../images/weapons/silvershower-heartstrings.png",
        icon: "../images/icons/silvershower-heartstrings.png"
    },
    {
        name: "Skyward Harp",
        rarity: 5,
        type: "Bow",
        baseAtk: 674,
        substat: "CRIT Rate",
        description: "A 5-star bow with CRIT Rate as its second stat.",
        image: "../images/weapons/skyward-harp.png",
        icon: "../images/icons/skyward-harp.png"
    },
    {
        name: "The Daybreak Chronicles",
        rarity: 5,
        type: "Bow",
        baseAtk: 674,
        substat: "CRIT DMG",
        description: "A 5-star bow with CRIT DMG as its second stat.",
        image: "../images/weapons/the-daybreak-chronicles.png",
        icon: "../images/icons/the-daybreak-chronicles.png"
    },
    {
        name: "The First Great Magic",
        rarity: 5,
        type: "Bow",
        baseAtk: 608,
        substat: "CRIT DMG",
        description: "A 5-star bow with CRIT DMG as its second stat.",
        image: "../images/weapons/the-first-great-magic.png",
        icon: "../images/icons/the-first-great-magic.png"
    },
    {
        name: "Thundering Pulse",
        rarity: 5,
        type: "Bow",
        baseAtk: 608,
        substat: "CRIT DMG",
        description: "A 5-star bow with CRIT DMG as its second stat.",
        image: "../images/weapons/thundering-pulse.png",
        icon: "../images/icons/thundering-pulse.png"
    },
    {
        name: "Alley Hunter",
        rarity: 4,
        type: "Bow",
        baseAtk: 565,
        substat: "ATK",
        description: "A 4-star bow with ATK as its second stat.",
        image: "../images/weapons/alley-hunter.png",
        icon: "../images/icons/alley-hunter.png"
    },
    {
        name: "Blackcliff Warbow",
        rarity: 4,
        type: "Bow",
        baseAtk: 565,
        substat: "CRIT DMG",
        description: "A 4-star bow with CRIT DMG as its second stat.",
        image: "../images/weapons/blackcliff-warbow.png",
        icon: "../images/icons/blackcliff-warbow.png"
    },
    {
        name: "Breezeborne Refrain",
        rarity: 4,
        type: "Bow",
        baseAtk: 510,
        substat: "CRIT Rate",
        description: "A 4-star bow with CRIT Rate as its second stat.",
        image: "../images/weapons/breezeborne-refrain.png",
        icon: "../images/icons/breezeborne-refrain.png"
    },
    {
        name: "Chain Breaker",
        rarity: 4,
        type: "Bow",
        baseAtk: 565,
        substat: "ATK",
        description: "A 4-star bow with ATK as its second stat.",
        image: "../images/weapons/chain-breaker.png",
        icon: "../images/icons/chain-breaker.png"
    },
    {
        name: "Cloudforged",
        rarity: 4,
        type: "Bow",
        baseAtk: 510,
        substat: "Elemental Mastery",
        description: "A 4-star bow with Elemental Mastery as its second stat.",
        image: "../images/weapons/cloudforged.png",
        icon: "../images/icons/cloudforged.png"
    },
    {
        name: "Compound Bow",
        rarity: 4,
        type: "Bow",
        baseAtk: 454,
        substat: "Physical DMG Bonus",
        description: "A 4-star bow with Physical DMG Bonus as its second stat.",
        image: "../images/weapons/compound-bow.png",
        icon: "../images/icons/compound-bow.png"
    },
    {
        name: "Covenant of Frost and Snow",
        rarity: 4,
        type: "Bow",
        baseAtk: 510,
        substat: "DEF",
        description: "A 4-star bow with DEF as its second stat.",
        image: "../images/weapons/covenant-of-frost-and-snow.png",
        icon: "../images/icons/covenant-of-frost-and-snow.png"
    },
    {
        name: "End of the Line",
        rarity: 4,
        type: "Bow",
        baseAtk: 510,
        substat: "Energy Recharge",
        description: "A 4-star bow with Energy Recharge as its second stat.",
        image: "../images/weapons/end-of-the-line.png",
        icon: "../images/icons/end-of-the-line.png"
    },
    {
        name: "Fading Twilight",
        rarity: 4,
        type: "Bow",
        baseAtk: 565,
        substat: "Energy Recharge",
        description: "A 4-star bow with Energy Recharge as its second stat.",
        image: "../images/weapons/fading-twilight.png",
        icon: "../images/icons/fading-twilight.png"
    },
    {
        name: "Favonius Warbow",
        rarity: 4,
        type: "Bow",
        baseAtk: 454,
        substat: "Energy Recharge",
        description: "A 4-star bow with Energy Recharge as its second stat.",
        image: "../images/weapons/favonius-warbow.png",
        icon: "../images/icons/favonius-warbow.png"
    },
    {
        name: "Flower-Wreathed Feathers",
        rarity: 4,
        type: "Bow",
        baseAtk: 510,
        substat: "ATK",
        description: "A 4-star bow with ATK as its second stat.",
        image: "../images/weapons/flower-wreathed-feathers.png",
        icon: "../images/icons/flower-wreathed-feathers.png"
    },
    {
        name: "Hamayumi",
        rarity: 4,
        type: "Bow",
        baseAtk: 454,
        substat: "ATK",
        description: "A 4-star bow with ATK as its second stat.",
        image: "../images/weapons/hamayumi.png",
        icon: "../images/icons/hamayumi.png"
    },
    {
        name: "Ibis Piercer",
        rarity: 4,
        type: "Bow",
        baseAtk: 565,
        substat: "ATK",
        description: "A 4-star bow with ATK as its second stat.",
        image: "../images/weapons/ibis-piercer.png",
        icon: "../images/icons/ibis-piercer.png"
    },
    {
        name: "Jade Vista",
        rarity: 4,
        type: "Bow",
        baseAtk: 510,
        substat: "CRIT Rate",
        description: "A 4-star bow with CRIT Rate as its second stat.",
        image: "../images/weapons/jade-vista.png",
        icon: "../images/icons/jade-vista.png"
    },
    {
        name: "King's Squire",
        rarity: 4,
        type: "Bow",
        baseAtk: 454,
        substat: "ATK",
        description: "A 4-star bow with ATK as its second stat.",
        image: "../images/weapons/kings-squire.png",
        icon: "../images/icons/kings-squire.png"
    },
    {
        name: "Mitternachts Waltz",
        rarity: 4,
        type: "Bow",
        baseAtk: 510,
        substat: "Physical DMG Bonus",
        description: "A 4-star bow with Physical DMG Bonus as its second stat.",
        image: "../images/weapons/mitternachts-waltz.png",
        icon: "../images/icons/mitternachts-waltz.png"
    },
    {
        name: "Mouun's Moon",
        rarity: 4,
        type: "Bow",
        baseAtk: 565,
        substat: "ATK",
        description: "A 4-star bow with ATK as its second stat.",
        image: "../images/weapons/mouuns-moon.png",
        icon: "../images/icons/mouuns-moon.png"
    },
    {
        name: "Predator",
        rarity: 4,
        type: "Bow",
        baseAtk: 510,
        substat: "ATK",
        description: "A 4-star bow with ATK as its second stat.",
        image: "../images/weapons/predator.png",
        icon: "../images/icons/predator.png"
    },
    {
        name: "Prototype Crescent",
        rarity: 4,
        type: "Bow",
        baseAtk: 510,
        substat: "ATK",
        description: "A 4-star bow with ATK as its second stat.",
        image: "../images/weapons/prototype-crescent.png",
        icon: "../images/icons/prototype-crescent.png"
    },
    {
        name: "Rainbow Serpent's Rain Bow",
        rarity: 4,
        type: "Bow",
        baseAtk: 510,
        substat: "Energy Recharge",
        description: "A 4-star bow with Energy Recharge as its second stat.",
        image: "../images/weapons/rainbow-serpents-rain-bow.png",
        icon: "../images/icons/rainbow-serpents-rain-bow.png"
    },
    {
        name: "Range Gauge",
        rarity: 4,
        type: "Bow",
        baseAtk: 565,
        substat: "ATK",
        description: "A 4-star bow with ATK as its second stat.",
        image: "../images/weapons/range-gauge.png",
        icon: "../images/icons/range-gauge.png"
    },
    {
        name: "Royal Bow",
        rarity: 4,
        type: "Bow",
        baseAtk: 510,
        substat: "ATK",
        description: "A 4-star bow with ATK as its second stat.",
        image: "../images/weapons/royal-bow.png",
        icon: "../images/icons/royal-bow.png"
    },
    {
        name: "Rust",
        rarity: 4,
        type: "Bow",
        baseAtk: 510,
        substat: "ATK",
        description: "A 4-star bow with ATK as its second stat.",
        image: "../images/weapons/rust.png",
        icon: "../images/icons/rust.png"
    },
    {
        name: "Sacrificial Bow",
        rarity: 4,
        type: "Bow",
        baseAtk: 565,
        substat: "Energy Recharge",
        description: "A 4-star bow with Energy Recharge as its second stat.",
        image: "../images/weapons/sacrificial-bow.png",
        icon: "../images/icons/sacrificial-bow.png"
    },
    {
        name: "Scion of the Blazing Sun",
        rarity: 4,
        type: "Bow",
        baseAtk: 565,
        substat: "CRIT Rate",
        description: "A 4-star bow with CRIT Rate as its second stat.",
        image: "../images/weapons/scion-of-the-blazing-sun.png",
        icon: "../images/icons/scion-of-the-blazing-sun.png"
    },
    {
        name: "Sequence of Solitude",
        rarity: 4,
        type: "Bow",
        baseAtk: 510,
        substat: "HP",
        description: "A 4-star bow with HP as its second stat.",
        image: "../images/weapons/sequence-of-solitude.png",
        icon: "../images/icons/sequence-of-solitude.png"
    },
    {
        name: "Snare Hook",
        rarity: 4,
        type: "Bow",
        baseAtk: 454,
        substat: "Energy Recharge",
        description: "A 4-star bow with Energy Recharge as its second stat.",
        image: "../images/weapons/snare-hook.png",
        icon: "../images/icons/snare-hook.png"
    },
    {
        name: "Song of Stillness",
        rarity: 4,
        type: "Bow",
        baseAtk: 510,
        substat: "ATK",
        description: "A 4-star bow with ATK as its second stat.",
        image: "../images/weapons/song-of-stillness.png",
        icon: "../images/icons/song-of-stillness.png"
    },
    {
        name: "The Stringless",
        rarity: 4,
        type: "Bow",
        baseAtk: 510,
        substat: "Elemental Mastery",
        description: "A 4-star bow with Elemental Mastery as its second stat.",
        image: "../images/weapons/the-stringless.png",
        icon: "../images/icons/the-stringless.png"
    },
    {
        name: "The Viridescent Hunt",
        rarity: 4,
        type: "Bow",
        baseAtk: 510,
        substat: "CRIT Rate",
        description: "A 4-star bow with CRIT Rate as its second stat.",
        image: "../images/weapons/the-viridescent-hunt.png",
        icon: "../images/icons/the-viridescent-hunt.png"
    },
    {
        name: "Windblume Ode",
        rarity: 4,
        type: "Bow",
        baseAtk: 510,
        substat: "Elemental Mastery",
        description: "A 4-star bow with Elemental Mastery as its second stat.",
        image: "../images/weapons/windblume-ode.png",
        icon: "../images/icons/windblume-ode.png"
    },
    {
        name: "Messenger",
        rarity: 3,
        type: "Bow",
        baseAtk: 448,
        substat: "CRIT DMG",
        description: "A 3-star bow with CRIT DMG as its second stat.",
        image: "../images/weapons/messenger.png",
        icon: "../images/icons/messenger.png"
    },
    {
        name: "Raven Bow",
        rarity: 3,
        type: "Bow",
        baseAtk: 448,
        substat: "Elemental Mastery",
        description: "A 3-star bow with Elemental Mastery as its second stat.",
        image: "../images/weapons/raven-bow.png",
        icon: "../images/icons/raven-bow.png"
    },
    {
        name: "Recurve Bow",
        rarity: 3,
        type: "Bow",
        baseAtk: 354,
        substat: "HP",
        description: "A 3-star bow with HP as its second stat.",
        image: "../images/weapons/recurve-bow.png",
        icon: "../images/icons/recurve-bow.png"
    },
    {
        name: "Sharpshooter's Oath",
        rarity: 3,
        type: "Bow",
        baseAtk: 401,
        substat: "CRIT DMG",
        description: "A 3-star bow with CRIT DMG as its second stat.",
        image: "../images/weapons/sharpshooters-oath.png",
        icon: "../images/icons/sharpshooters-oath.png"
    },
    {
        name: "Slingshot",
        rarity: 3,
        type: "Bow",
        baseAtk: 354,
        substat: "CRIT Rate",
        description: "A 3-star bow with CRIT Rate as its second stat.",
        image: "../images/weapons/slingshot.png",
        icon: "../images/icons/slingshot.png"
    },
    {
        name: "Seasoned Hunter's Bow",
        rarity: 2,
        type: "Bow",
        baseAtk: 243,
        substat: "None",
        description: "A 2-star bow without a second stat.",
        image: "../images/weapons/seasoned-hunters-bow.png",
        icon: "../images/icons/seasoned-hunters-bow.png"
    },
    {
        name: "Hunter's Bow",
        rarity: 1,
        type: "Bow",
        baseAtk: 185,
        substat: "None",
        description: "A 1-star bow without a second stat.",
        image: "../images/weapons/hunters-bow.png",
        icon: "../images/icons/hunters-bow.png"
    },
    {
        name: "A Thousand Floating Dreams",
        rarity: 5,
        type: "Catalyst",
        baseAtk: 542,
        substat: "Elemental Mastery",
        description: "A 5-star catalyst with Elemental Mastery as its second stat.",
        image: "../images/weapons/a-thousand-floating-dreams.png",
        icon: "../images/icons/a-thousand-floating-dreams.png"
    },
    {
        name: "Angelos' Heptades",
        rarity: 5,
        type: "Catalyst",
        baseAtk: 741,
        substat: "ATK",
        description: "A 5-star catalyst with ATK as its second stat.",
        image: "../images/weapons/angelos-heptades.png",
        icon: "../images/icons/angelos-heptades.png"
    },
    {
        name: "Cashflow Supervision",
        rarity: 5,
        type: "Catalyst",
        baseAtk: 674,
        substat: "CRIT Rate",
        description: "A 5-star catalyst with CRIT Rate as its second stat.",
        image: "../images/weapons/cashflow-supervision.png",
        icon: "../images/icons/cashflow-supervision.png"
    },
    {
        name: "Crane's Echoing Call",
        rarity: 5,
        type: "Catalyst",
        baseAtk: 741,
        substat: "ATK",
        description: "A 5-star catalyst with ATK as its second stat.",
        image: "../images/weapons/cranes-echoing-call.png",
        icon: "../images/icons/cranes-echoing-call.png"
    },
    {
        name: "Everlasting Moonglow",
        rarity: 5,
        type: "Catalyst",
        baseAtk: 608,
        substat: "HP",
        description: "A 5-star catalyst with HP as its second stat.",
        image: "../images/weapons/everlasting-moonglow.png",
        icon: "../images/icons/everlasting-moonglow.png"
    },
    {
        name: "Hymn of the Maelstrom",
        rarity: 5,
        type: "Catalyst",
        baseAtk: 542,
        substat: "HP",
        description: "A 5-star catalyst with HP as its second stat.",
        image: "../images/weapons/hymn-of-the-maelstrom.png",
        icon: "../images/icons/hymn-of-the-maelstrom.png"
    },
    {
        name: "Jadefall's Splendor",
        rarity: 5,
        type: "Catalyst",
        baseAtk: 608,
        substat: "HP",
        description: "A 5-star catalyst with HP as its second stat.",
        image: "../images/weapons/jadefalls-splendor.png",
        icon: "../images/icons/jadefalls-splendor.png"
    },
    {
        name: "Kagura's Verity",
        rarity: 5,
        type: "Catalyst",
        baseAtk: 608,
        substat: "CRIT DMG",
        description: "A 5-star catalyst with CRIT DMG as its second stat.",
        image: "../images/weapons/kaguras-verity.png",
        icon: "../images/icons/kaguras-verity.png"
    },
    {
        name: "Lost Prayer to the Sacred Winds",
        rarity: 5,
        type: "Catalyst",
        baseAtk: 608,
        substat: "CRIT Rate",
        description: "A 5-star catalyst with CRIT Rate as its second stat.",
        image: "../images/weapons/lost-prayer-to-the-sacred-winds.png",
        icon: "../images/icons/lost-prayer-to-the-sacred-winds.png"
    },
    {
        name: "Memory of Dust",
        rarity: 5,
        type: "Catalyst",
        baseAtk: 608,
        substat: "ATK",
        description: "A 5-star catalyst with ATK as its second stat.",
        image: "../images/weapons/memory-of-dust.png",
        icon: "../images/icons/memory-of-dust.png"
    },
    {
        name: "Nightweaver's Looking Glass",
        rarity: 5,
        type: "Catalyst",
        baseAtk: 542,
        substat: "Elemental Mastery",
        description: "A 5-star catalyst with Elemental Mastery as its second stat.",
        image: "../images/weapons/nightweavers-looking-glass.png",
        icon: "../images/icons/nightweavers-looking-glass.png"
    },
    {
        name: "Nocturne's Curtain Call",
        rarity: 5,
        type: "Catalyst",
        baseAtk: 542,
        substat: "CRIT DMG",
        description: "A 5-star catalyst with CRIT DMG as its second stat.",
        image: "../images/weapons/nocturnes-curtain-call.png",
        icon: "../images/icons/nocturnes-curtain-call.png"
    },
    {
        name: "Reliquary of Truth",
        rarity: 5,
        type: "Catalyst",
        baseAtk: 542,
        substat: "CRIT DMG",
        description: "A 5-star catalyst with CRIT DMG as its second stat.",
        image: "../images/weapons/reliquary-of-truth.png",
        icon: "../images/icons/reliquary-of-truth.png"
    },
    {
        name: "Skyward Atlas",
        rarity: 5,
        type: "Catalyst",
        baseAtk: 674,
        substat: "ATK",
        description: "A 5-star catalyst with ATK as its second stat.",
        image: "../images/weapons/skyward-atlas.png",
        icon: "../images/icons/skyward-atlas.png"
    },
    {
        name: "Starcaller's Watch",
        rarity: 5,
        type: "Catalyst",
        baseAtk: 542,
        substat: "Elemental Mastery",
        description: "A 5-star catalyst with Elemental Mastery as its second stat.",
        image: "../images/weapons/starcallers-watch.png",
        icon: "../images/icons/starcallers-watch.png"
    },
    {
        name: "Starsealed Edict",
        rarity: 5,
        type: "Catalyst",
        baseAtk: 542,
        substat: "CRIT DMG",
        description: "A 5-star catalyst with CRIT DMG as its second stat.",
        image: "../images/weapons/starsealed-edict.png",
        icon: "../images/icons/starsealed-edict.png"
    },
    {
        name: "Sunny Morning Sleep-In",
        rarity: 5,
        type: "Catalyst",
        baseAtk: 542,
        substat: "Elemental Mastery",
        description: "A 5-star catalyst with Elemental Mastery as its second stat.",
        image: "../images/weapons/sunny-morning-sleep-in.png",
        icon: "../images/icons/sunny-morning-sleep-in.png"
    },
    {
        name: "Surf's Up",
        rarity: 5,
        type: "Catalyst",
        baseAtk: 542,
        substat: "CRIT DMG",
        description: "A 5-star catalyst with CRIT DMG as its second stat.",
        image: "../images/weapons/surfs-up.png",
        icon: "../images/icons/surfs-up.png"
    },
    {
        name: "Tome of the Eternal Flow",
        rarity: 5,
        type: "Catalyst",
        baseAtk: 542,
        substat: "CRIT DMG",
        description: "A 5-star catalyst with CRIT DMG as its second stat.",
        image: "../images/weapons/tome-of-the-eternal-flow.png",
        icon: "../images/icons/tome-of-the-eternal-flow.png"
    },
    {
        name: "Tulaytullah's Remembrance",
        rarity: 5,
        type: "Catalyst",
        baseAtk: 674,
        substat: "CRIT DMG",
        description: "A 5-star catalyst with CRIT DMG as its second stat.",
        image: "../images/weapons/tulaytullahs-remembrance.png",
        icon: "../images/icons/tulaytullahs-remembrance.png"
    },
    {
        name: "Vivid Notions",
        rarity: 5,
        type: "Catalyst",
        baseAtk: 674,
        substat: "CRIT DMG",
        description: "A 5-star catalyst with CRIT DMG as its second stat.",
        image: "../images/weapons/vivid-notions.png",
        icon: "../images/icons/vivid-notions.png"
    },
    {
        name: "Ash-Graven Drinking Horn",
        rarity: 4,
        type: "Catalyst",
        baseAtk: 510,
        substat: "HP",
        description: "A 4-star catalyst with HP as its second stat.",
        image: "../images/weapons/ash-graven-drinking-horn.png",
        icon: "../images/icons/ash-graven-drinking-horn.png"
    },
    {
        name: "Ballad of the Boundless Blue",
        rarity: 4,
        type: "Catalyst",
        baseAtk: 565,
        substat: "Energy Recharge",
        description: "A 4-star catalyst with Energy Recharge as its second stat.",
        image: "../images/weapons/ballad-of-the-boundless-blue.png",
        icon: "../images/icons/ballad-of-the-boundless-blue.png"
    },
    {
        name: "Blackcliff Agate",
        rarity: 4,
        type: "Catalyst",
        baseAtk: 510,
        substat: "CRIT DMG",
        description: "A 4-star catalyst with CRIT DMG as its second stat.",
        image: "../images/weapons/blackcliff-agate.png",
        icon: "../images/icons/blackcliff-agate.png"
    },
    {
        name: "Blackmarrow Lantern",
        rarity: 4,
        type: "Catalyst",
        baseAtk: 454,
        substat: "Elemental Mastery",
        description: "A 4-star catalyst with Elemental Mastery as its second stat.",
        image: "../images/weapons/blackmarrow-lantern.png",
        icon: "../images/icons/blackmarrow-lantern.png"
    },
    {
        name: "Clash of Kings",
        rarity: 4,
        type: "Catalyst",
        baseAtk: 510,
        substat: "CRIT Rate",
        description: "A 4-star catalyst with CRIT Rate as its second stat.",
        image: "../images/weapons/clash-of-kings.png",
        icon: "../images/icons/clash-of-kings.png"
    },
    {
        name: "Dawning Frost",
        rarity: 4,
        type: "Catalyst",
        baseAtk: 510,
        substat: "CRIT DMG",
        description: "A 4-star catalyst with CRIT DMG as its second stat.",
        image: "../images/weapons/dawning-frost.png",
        icon: "../images/icons/dawning-frost.png"
    },
    {
        name: "Dodoco Tales",
        rarity: 4,
        type: "Catalyst",
        baseAtk: 454,
        substat: "ATK",
        description: "A 4-star catalyst with ATK as its second stat.",
        image: "../images/weapons/dodoco-tales.png",
        icon: "../images/icons/dodoco-tales.png"
    },
    {
        name: "Echoes of the Heart",
        rarity: 4,
        type: "Catalyst",
        baseAtk: 565,
        substat: "ATK",
        description: "A 4-star catalyst with ATK as its second stat.",
        image: "../images/weapons/echoes-of-the-heart.png",
        icon: "../images/icons/echoes-of-the-heart.png"
    },
    {
        name: "Etherlight Spindlelute",
        rarity: 4,
        type: "Catalyst",
        baseAtk: 510,
        substat: "Energy Recharge",
        description: "A 4-star catalyst with Energy Recharge as its second stat.",
        image: "../images/weapons/etherlight-spindlelute.png",
        icon: "../images/icons/etherlight-spindlelute.png"
    },
    {
        name: "Eye of Perception",
        rarity: 4,
        type: "Catalyst",
        baseAtk: 454,
        substat: "ATK",
        description: "A 4-star catalyst with ATK as its second stat.",
        image: "../images/weapons/eye-of-perception.png",
        icon: "../images/icons/eye-of-perception.png"
    },
    {
        name: "Favonius Codex",
        rarity: 4,
        type: "Catalyst",
        baseAtk: 510,
        substat: "Energy Recharge",
        description: "A 4-star catalyst with Energy Recharge as its second stat.",
        image: "../images/weapons/favonius-codex.png",
        icon: "../images/icons/favonius-codex.png"
    },
    {
        name: "Flowing Purity",
        rarity: 4,
        type: "Catalyst",
        baseAtk: 565,
        substat: "ATK",
        description: "A 4-star catalyst with ATK as its second stat.",
        image: "../images/weapons/flowing-purity.png",
        icon: "../images/icons/flowing-purity.png"
    },
    {
        name: "Frostbearer",
        rarity: 4,
        type: "Catalyst",
        baseAtk: 510,
        substat: "ATK",
        description: "A 4-star catalyst with ATK as its second stat.",
        image: "../images/weapons/frostbearer.png",
        icon: "../images/icons/frostbearer.png"
    },
    {
        name: "Fruit of Fulfillment",
        rarity: 4,
        type: "Catalyst",
        baseAtk: 510,
        substat: "Energy Recharge",
        description: "A 4-star catalyst with Energy Recharge as its second stat.",
        image: "../images/weapons/fruit-of-fulfillment.png",
        icon: "../images/icons/fruit-of-fulfillment.png"
    },
    {
        name: "Hakushin Ring",
        rarity: 4,
        type: "Catalyst",
        baseAtk: 565,
        substat: "Energy Recharge",
        description: "A 4-star catalyst with Energy Recharge as its second stat.",
        image: "../images/weapons/hakushin-ring.png",
        icon: "../images/icons/hakushin-ring.png"
    },
    {
        name: "Mappa Mare",
        rarity: 4,
        type: "Catalyst",
        baseAtk: 565,
        substat: "Elemental Mastery",
        description: "A 4-star catalyst with Elemental Mastery as its second stat.",
        image: "../images/weapons/mappa-mare.png",
        icon: "../images/icons/mappa-mare.png"
    },
    {
        name: "Oathsworn Eye",
        rarity: 4,
        type: "Catalyst",
        baseAtk: 565,
        substat: "ATK",
        description: "A 4-star catalyst with ATK as its second stat.",
        image: "../images/weapons/oathsworn-eye.png",
        icon: "../images/icons/oathsworn-eye.png"
    },
    {
        name: "Prototype Amber",
        rarity: 4,
        type: "Catalyst",
        baseAtk: 510,
        substat: "HP",
        description: "A 4-star catalyst with HP as its second stat.",
        image: "../images/weapons/prototype-amber.png",
        icon: "../images/icons/prototype-amber.png"
    },
    {
        name: "Ring of Yaxche",
        rarity: 4,
        type: "Catalyst",
        baseAtk: 510,
        substat: "HP",
        description: "A 4-star catalyst with HP as its second stat.",
        image: "../images/weapons/ring-of-yaxche.png",
        icon: "../images/icons/ring-of-yaxche.png"
    },
    {
        name: "Royal Grimoire",
        rarity: 4,
        type: "Catalyst",
        baseAtk: 565,
        substat: "ATK",
        description: "A 4-star catalyst with ATK as its second stat.",
        image: "../images/weapons/royal-grimoire.png",
        icon: "../images/icons/royal-grimoire.png"
    },
    {
        name: "Sacrificial Fragments",
        rarity: 4,
        type: "Catalyst",
        baseAtk: 454,
        substat: "Elemental Mastery",
        description: "A 4-star catalyst with Elemental Mastery as its second stat.",
        image: "../images/weapons/sacrificial-fragments.png",
        icon: "../images/icons/sacrificial-fragments.png"
    },
    {
        name: "Sacrificial Jade",
        rarity: 4,
        type: "Catalyst",
        baseAtk: 454,
        substat: "CRIT Rate",
        description: "A 4-star catalyst with CRIT Rate as its second stat.",
        image: "../images/weapons/sacrificial-jade.png",
        icon: "../images/icons/sacrificial-jade.png"
    },
    {
        name: "Solar Pearl",
        rarity: 4,
        type: "Catalyst",
        baseAtk: 510,
        substat: "CRIT Rate",
        description: "A 4-star catalyst with CRIT Rate as its second stat.",
        image: "../images/weapons/solar-pearl.png",
        icon: "../images/icons/solar-pearl.png"
    },
    {
        name: "The Widsith",
        rarity: 4,
        type: "Catalyst",
        baseAtk: 510,
        substat: "CRIT DMG",
        description: "A 4-star catalyst with CRIT DMG as its second stat.",
        image: "../images/weapons/the-widsith.png",
        icon: "../images/icons/the-widsith.png"
    },
    {
        name: "Wandering Evenstar",
        rarity: 4,
        type: "Catalyst",
        baseAtk: 510,
        substat: "Elemental Mastery",
        description: "A 4-star catalyst with Elemental Mastery as its second stat.",
        image: "../images/weapons/wandering-evenstar.png",
        icon: "../images/icons/wandering-evenstar.png"
    },
    {
        name: "Waveriding Whirl",
        rarity: 4,
        type: "Catalyst",
        baseAtk: 454,
        substat: "Energy Recharge",
        description: "A 4-star catalyst with Energy Recharge as its second stat.",
        image: "../images/weapons/waveriding-whirl.png",
        icon: "../images/icons/waveriding-whirl.png"
    },
    {
        name: "Wine and Song",
        rarity: 4,
        type: "Catalyst",
        baseAtk: 565,
        substat: "Energy Recharge",
        description: "A 4-star catalyst with Energy Recharge as its second stat.",
        image: "../images/weapons/wine-and-song.png",
        icon: "../images/icons/wine-and-song.png"
    },
    {
        name: "Winter's Heavy Heart",
        rarity: 4,
        type: "Catalyst",
        baseAtk: 510,
        substat: "CRIT DMG",
        description: "A 4-star catalyst with CRIT DMG as its second stat.",
        image: "../images/weapons/winters-heavy-heart.png",
        icon: "../images/icons/winters-heavy-heart.png"
    },
    {
        name: "Emerald Orb",
        rarity: 3,
        type: "Catalyst",
        baseAtk: 448,
        substat: "Elemental Mastery",
        description: "A 3-star catalyst with Elemental Mastery as its second stat.",
        image: "../images/weapons/emerald-orb.png",
        icon: "../images/icons/emerald-orb.png"
    },
    {
        name: "Magic Guide",
        rarity: 3,
        type: "Catalyst",
        baseAtk: 354,
        substat: "Elemental Mastery",
        description: "A 3-star catalyst with Elemental Mastery as its second stat.",
        image: "../images/weapons/magic-guide.png",
        icon: "../images/icons/magic-guide.png"
    },
    {
        name: "Otherworldly Story",
        rarity: 3,
        type: "Catalyst",
        baseAtk: 401,
        substat: "Energy Recharge",
        description: "A 3-star catalyst with Energy Recharge as its second stat.",
        image: "../images/weapons/otherworldly-story.png",
        icon: "../images/icons/otherworldly-story.png"
    },
    {
        name: "Thrilling Tales of Dragon Slayers",
        rarity: 3,
        type: "Catalyst",
        baseAtk: 401,
        substat: "HP",
        description: "A 3-star catalyst with HP as its second stat.",
        image: "../images/weapons/thrilling-tales-of-dragon-slayers.png",
        icon: "../images/icons/thrilling-tales-of-dragon-slayers.png"
    },
    {
        name: "Twin Nephrite",
        rarity: 3,
        type: "Catalyst",
        baseAtk: 448,
        substat: "CRIT Rate",
        description: "A 3-star catalyst with CRIT Rate as its second stat.",
        image: "../images/weapons/twin-nephrite.png",
        icon: "../images/icons/twin-nephrite.png"
    },
    {
        name: "Pocket Grimoire",
        rarity: 2,
        type: "Catalyst",
        baseAtk: 243,
        substat: "None",
        description: "A 2-star catalyst without a second stat.",
        image: "../images/weapons/pocket-grimoire.png",
        icon: "../images/icons/pocket-grimoire.png"
    },
    {
        name: "Apprentice's Notes",
        rarity: 1,
        type: "Catalyst",
        baseAtk: 185,
        substat: "None",
        description: "A 1-star catalyst without a second stat.",
        image: "../images/weapons/apprentices-notes.png",
        icon: "../images/icons/apprentices-notes.png"
    }
];

export default weapons;
