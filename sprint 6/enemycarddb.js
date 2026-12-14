const enemies = [
    {
        name: "Stormterror Dvalin",
        type: "Weekly Boss",
        element: "Anemo",
        region: "Mondstadt",
        description: "A weekly boss from Mondstadt.",
        image: "../images/enemies/stormterror-dvalin.png",
        icon: "../images/icons/stormterror-dvalin.png"
    },
    {
        name: "Andrius",
        type: "Weekly Boss",
        element: "Cryo",
        region: "Mondstadt",
        description: "A weekly boss from Mondstadt.",
        image: "../images/enemies/andrius.png",
        icon: "../images/icons/andrius.png"
    },
    {
        name: "Childe",
        type: "Weekly Boss",
        element: "Multiple",
        region: "Liyue",
        description: "A weekly boss from Liyue.",
        image: "../images/enemies/childe.png",
        icon: "../images/icons/childe.png"
    },
    {
        name: "Azhdaha",
        type: "Weekly Boss",
        element: "Multiple",
        region: "Liyue",
        description: "A weekly boss from Liyue.",
        image: "../images/enemies/azhdaha.png",
        icon: "../images/icons/azhdaha.png"
    },
    {
        name: "La Signora",
        type: "Weekly Boss",
        element: "Multiple",
        region: "Inazuma",
        description: "A weekly boss from Inazuma.",
        image: "../images/enemies/la-signora.png",
        icon: "../images/icons/la-signora.png"
    },
    {
        name: "Magatsu Mitake Narukami no Mikoto",
        type: "Weekly Boss",
        element: "Electro",
        region: "Inazuma",
        description: "A weekly boss from Inazuma.",
        image: "../images/enemies/magatsu-mitake-narukami-no-mikoto.png",
        icon: "../images/icons/magatsu-mitake-narukami-no-mikoto.png"
    },
    {
        name: "Everlasting Lord of Arcane Wisdom",
        type: "Weekly Boss",
        element: "Multiple",
        region: "Sumeru",
        description: "A weekly boss from Sumeru.",
        image: "../images/enemies/everlasting-lord-of-arcane-wisdom.png",
        icon: "../images/icons/everlasting-lord-of-arcane-wisdom.png"
    },
    {
        name: "Guardian of Apep's Oasis",
        type: "Weekly Boss",
        element: "Dendro",
        region: "Sumeru",
        description: "A weekly boss from Sumeru.",
        image: "../images/enemies/guardian-of-apeps-oasis.png",
        icon: "../images/icons/guardian-of-apeps-oasis.png"
    },
    {
        name: "All-Devouring Narwhal",
        type: "Weekly Boss",
        element: "Hydro",
        region: "Fontaine",
        description: "A weekly boss from Fontaine.",
        image: "../images/enemies/all-devouring-narwhal.png",
        icon: "../images/icons/all-devouring-narwhal.png"
    },
    {
        name: "The Knave",
        type: "Weekly Boss",
        element: "Pyro",
        region: "Fontaine",
        description: "A weekly boss from Fontaine.",
        image: "../images/enemies/the-knave.png",
        icon: "../images/icons/the-knave.png"
    },
    {
        name: "Lord of Eroded Primal Fire",
        type: "Weekly Boss",
        element: "Pyro",
        region: "Natlan",
        description: "A weekly boss from Natlan.",
        image: "../images/enemies/lord-of-eroded-primal-fire.png",
        icon: "../images/icons/lord-of-eroded-primal-fire.png"
    },
    {
        name: "The Game Before the Gate",
        type: "Weekly Boss",
        element: "Multiple",
        region: "Mondstadt",
        description: "A weekly boss from Mondstadt.",
        image: "../images/enemies/the-game-before-the-gate.png",
        icon: "../images/icons/the-game-before-the-gate.png"
    },
    {
        name: "The Doctor",
        type: "Weekly Boss",
        element: "Multiple",
        region: "Nod-Krai",
        description: "A weekly boss from Nod-Krai.",
        image: "../images/enemies/the-doctor.png",
        icon: "../images/icons/the-doctor.png"
    },
    {
        name: "Anemo Hypostasis",
        type: "Normal Boss",
        element: "Anemo",
        region: "Mondstadt",
        description: "A world boss from Mondstadt.",
        image: "../images/enemies/anemo-hypostasis.png",
        icon: "../images/icons/anemo-hypostasis.png"
    },
    {
        name: "Electro Hypostasis",
        type: "Normal Boss",
        element: "Electro",
        region: "Mondstadt",
        description: "A world boss from Mondstadt.",
        image: "../images/enemies/electro-hypostasis.png",
        icon: "../images/icons/electro-hypostasis.png"
    },
    {
        name: "Cryo Regisvine",
        type: "Normal Boss",
        element: "Cryo",
        region: "Mondstadt",
        description: "A world boss from Mondstadt.",
        image: "../images/enemies/cryo-regisvine.png",
        icon: "../images/icons/cryo-regisvine.png"
    },
    {
        name: "Geo Hypostasis",
        type: "Normal Boss",
        element: "Geo",
        region: "Liyue",
        description: "A world boss from Liyue.",
        image: "../images/enemies/geo-hypostasis.png",
        icon: "../images/icons/geo-hypostasis.png"
    },
    {
        name: "Pyro Regisvine",
        type: "Normal Boss",
        element: "Pyro",
        region: "Liyue",
        description: "A world boss from Liyue.",
        image: "../images/enemies/pyro-regisvine.png",
        icon: "../images/icons/pyro-regisvine.png"
    },
    {
        name: "Oceanid",
        type: "Normal Boss",
        element: "Hydro",
        region: "Liyue",
        description: "A world boss from Liyue.",
        image: "../images/enemies/oceanid.png",
        icon: "../images/icons/oceanid.png"
    },
    {
        name: "Primo Geovishap",
        type: "Normal Boss",
        element: "Geo",
        region: "Liyue",
        description: "A world boss from Liyue.",
        image: "../images/enemies/primo-geovishap.png",
        icon: "../images/icons/primo-geovishap.png"
    },
    {
        name: "Cryo Hypostasis",
        type: "Normal Boss",
        element: "Cryo",
        region: "Mondstadt",
        description: "A world boss from Mondstadt.",
        image: "../images/enemies/cryo-hypostasis.png",
        icon: "../images/icons/cryo-hypostasis.png"
    },
    {
        name: "Maguu Kenki",
        type: "Normal Boss",
        element: "Multiple",
        region: "Inazuma",
        description: "A world boss from Inazuma.",
        image: "../images/enemies/maguu-kenki.png",
        icon: "../images/icons/maguu-kenki.png"
    },
    {
        name: "Perpetual Mechanical Array",
        type: "Normal Boss",
        element: "Physical",
        region: "Inazuma",
        description: "A world boss from Inazuma.",
        image: "../images/enemies/perpetual-mechanical-array.png",
        icon: "../images/icons/perpetual-mechanical-array.png"
    },
    {
        name: "Pyro Hypostasis",
        type: "Normal Boss",
        element: "Pyro",
        region: "Inazuma",
        description: "A world boss from Inazuma.",
        image: "../images/enemies/pyro-hypostasis.png",
        icon: "../images/icons/pyro-hypostasis.png"
    },
    {
        name: "Hydro Hypostasis",
        type: "Normal Boss",
        element: "Hydro",
        region: "Inazuma",
        description: "A world boss from Inazuma.",
        image: "../images/enemies/hydro-hypostasis.png",
        icon: "../images/icons/hydro-hypostasis.png"
    },
    {
        name: "Thunder Manifestation",
        type: "Normal Boss",
        element: "Electro",
        region: "Inazuma",
        description: "A world boss from Inazuma.",
        image: "../images/enemies/thunder-manifestation.png",
        icon: "../images/icons/thunder-manifestation.png"
    },
    {
        name: "Golden Wolflord",
        type: "Normal Boss",
        element: "Geo",
        region: "Inazuma",
        description: "A world boss from Inazuma.",
        image: "../images/enemies/golden-wolflord.png",
        icon: "../images/icons/golden-wolflord.png"
    },
    {
        name: "Bathysmal Vishap Herd",
        type: "Normal Boss",
        element: "Multiple",
        region: "Inazuma",
        description: "A world boss from Inazuma.",
        image: "../images/enemies/bathysmal-vishap-herd.png",
        icon: "../images/icons/bathysmal-vishap-herd.png"
    },
    {
        name: "Ruin Serpent",
        type: "Normal Boss",
        element: "Physical",
        region: "Liyue",
        description: "A world boss from Liyue.",
        image: "../images/enemies/ruin-serpent.png",
        icon: "../images/icons/ruin-serpent.png"
    },
    {
        name: "Jadeplume Terrorshroom",
        type: "Normal Boss",
        element: "Dendro",
        region: "Sumeru",
        description: "A world boss from Sumeru.",
        image: "../images/enemies/jadeplume-terrorshroom.png",
        icon: "../images/icons/jadeplume-terrorshroom.png"
    },
    {
        name: "Electro Regisvine",
        type: "Normal Boss",
        element: "Electro",
        region: "Sumeru",
        description: "A world boss from Sumeru.",
        image: "../images/enemies/electro-regisvine.png",
        icon: "../images/icons/electro-regisvine.png"
    },
    {
        name: "Aeonblight Drake",
        type: "Normal Boss",
        element: "Physical",
        region: "Sumeru",
        description: "A world boss from Sumeru.",
        image: "../images/enemies/aeonblight-drake.png",
        icon: "../images/icons/aeonblight-drake.png"
    },
    {
        name: "Algorithm of Semi-Intransient Matrix of Overseer Network",
        type: "Normal Boss",
        element: "Physical",
        region: "Sumeru",
        description: "A world boss from Sumeru.",
        image: "../images/enemies/algorithm-of-semi-intransient-matrix-of-overseer-network.png",
        icon: "../images/icons/algorithm-of-semi-intransient-matrix-of-overseer-network.png"
    },
    {
        name: "Dendro Hypostasis",
        type: "Normal Boss",
        element: "Dendro",
        region: "Sumeru",
        description: "A world boss from Sumeru.",
        image: "../images/enemies/dendro-hypostasis.png",
        icon: "../images/icons/dendro-hypostasis.png"
    },
    {
        name: "Setekh Wenut",
        type: "Normal Boss",
        element: "Anemo",
        region: "Sumeru",
        description: "A world boss from Sumeru.",
        image: "../images/enemies/setekh-wenut.png",
        icon: "../images/icons/setekh-wenut.png"
    },
    {
        name: "Iniquitous Baptist",
        type: "Normal Boss",
        element: "Multiple",
        region: "Sumeru",
        description: "A world boss from Sumeru.",
        image: "../images/enemies/iniquitous-baptist.png",
        icon: "../images/icons/iniquitous-baptist.png"
    },
    {
        name: "Icewind Suite",
        type: "Normal Boss",
        element: "Multiple",
        region: "Fontaine",
        description: "A world boss from Fontaine.",
        image: "../images/enemies/icewind-suite.png",
        icon: "../images/icons/icewind-suite.png"
    },
    {
        name: "Emperor of Fire and Iron",
        type: "Normal Boss",
        element: "Pyro",
        region: "Fontaine",
        description: "A world boss from Fontaine.",
        image: "../images/enemies/emperor-of-fire-and-iron.png",
        icon: "../images/icons/emperor-of-fire-and-iron.png"
    },
    {
        name: "Hydro Tulpa",
        type: "Normal Boss",
        element: "Hydro",
        region: "Fontaine",
        description: "A world boss from Fontaine.",
        image: "../images/enemies/hydro-tulpa.png",
        icon: "../images/icons/hydro-tulpa.png"
    },
    {
        name: "Experimental Field Generator",
        type: "Normal Boss",
        element: "Geo",
        region: "Fontaine",
        description: "A world boss from Fontaine.",
        image: "../images/enemies/experimental-field-generator.png",
        icon: "../images/icons/experimental-field-generator.png"
    },
    {
        name: "Millennial Pearl Seahorse",
        type: "Normal Boss",
        element: "Electro",
        region: "Fontaine",
        description: "A world boss from Fontaine.",
        image: "../images/enemies/millennial-pearl-seahorse.png",
        icon: "../images/icons/millennial-pearl-seahorse.png"
    },
    {
        name: "Fontemer Aberrants",
        type: "Normal Boss",
        element: "Multiple",
        region: "Fontaine",
        description: "A world boss from Fontaine.",
        image: "../images/enemies/fontemer-aberrants.png",
        icon: "../images/icons/fontemer-aberrants.png"
    },
    {
        name: "Solitary Suanni",
        type: "Normal Boss",
        element: "Anemo",
        region: "Liyue",
        description: "A world boss from Liyue.",
        image: "../images/enemies/solitary-suanni.png",
        icon: "../images/icons/solitary-suanni.png"
    },
    {
        name: "Legatus Golem",
        type: "Normal Boss",
        element: "Geo",
        region: "Fontaine",
        description: "A world boss from Fontaine.",
        image: "../images/enemies/legatus-golem.png",
        icon: "../images/icons/legatus-golem.png"
    },
    {
        name: "Goldflame Qucusaur Tyrant",
        type: "Normal Boss",
        element: "Pyro",
        region: "Natlan",
        description: "A world boss from Natlan.",
        image: "../images/enemies/goldflame-qucusaur-tyrant.png",
        icon: "../images/icons/goldflame-qucusaur-tyrant.png"
    },
    {
        name: "Gluttonous Yumkasaur Mountain King",
        type: "Normal Boss",
        element: "Dendro",
        region: "Natlan",
        description: "A world boss from Natlan.",
        image: "../images/enemies/gluttonous-yumkasaur-mountain-king.png",
        icon: "../images/icons/gluttonous-yumkasaur-mountain-king.png"
    },
    {
        name: "Wayward Hermetic Spiritspeaker",
        type: "Normal Boss",
        element: "Anemo",
        region: "Natlan",
        description: "A world boss from Natlan.",
        image: "../images/enemies/wayward-hermetic-spiritspeaker.png",
        icon: "../images/icons/wayward-hermetic-spiritspeaker.png"
    },
    {
        name: "Secret Source Automaton Configuration Device",
        type: "Normal Boss",
        element: "Physical",
        region: "Natlan",
        description: "A world boss from Natlan.",
        image: "../images/enemies/secret-source-automaton-configuration-device.png",
        icon: "../images/icons/secret-source-automaton-configuration-device.png"
    },
    {
        name: "Tenebrous Papilla",
        type: "Normal Boss",
        element: "Electro",
        region: "Natlan",
        description: "A world boss from Natlan.",
        image: "../images/enemies/tenebrous-papilla.png",
        icon: "../images/icons/tenebrous-papilla.png"
    },
    {
        name: "Wooden Shield Mitachurl",
        type: "Elite",
        element: "Physical",
        region: "Various",
        description: "An elite enemy found in several regions.",
        image: "../images/enemies/wooden-shield-mitachurl.png",
        icon: "../images/icons/wooden-shield-mitachurl.png"
    },
    {
        name: "Rock Shield Mitachurl",
        type: "Elite",
        element: "Geo",
        region: "Various",
        description: "An elite enemy found in several regions.",
        image: "../images/enemies/rock-shield-mitachurl.png",
        icon: "../images/icons/rock-shield-mitachurl.png"
    },
    {
        name: "Ice Shield Mitachurl",
        type: "Elite",
        element: "Cryo",
        region: "Various",
        description: "An elite enemy found in several regions.",
        image: "../images/enemies/ice-shield-mitachurl.png",
        icon: "../images/icons/ice-shield-mitachurl.png"
    },
    {
        name: "Blazing Axe Mitachurl",
        type: "Elite",
        element: "Pyro",
        region: "Various",
        description: "An elite enemy found in several regions.",
        image: "../images/enemies/blazing-axe-mitachurl.png",
        icon: "../images/icons/blazing-axe-mitachurl.png"
    },
    {
        name: "Stonehide Lawachurl",
        type: "Elite",
        element: "Geo",
        region: "Various",
        description: "An elite enemy found in several regions.",
        image: "../images/enemies/stonehide-lawachurl.png",
        icon: "../images/icons/stonehide-lawachurl.png"
    },
    {
        name: "Frostarm Lawachurl",
        type: "Elite",
        element: "Cryo",
        region: "Various",
        description: "An elite enemy found in several regions.",
        image: "../images/enemies/frostarm-lawachurl.png",
        icon: "../images/icons/frostarm-lawachurl.png"
    },
    {
        name: "Thunderhelm Lawachurl",
        type: "Elite",
        element: "Electro",
        region: "Various",
        description: "An elite enemy found in several regions.",
        image: "../images/enemies/thunderhelm-lawachurl.png",
        icon: "../images/icons/thunderhelm-lawachurl.png"
    },
    {
        name: "Ruin Guard",
        type: "Elite",
        element: "Physical",
        region: "Various",
        description: "An elite enemy found in several regions.",
        image: "../images/enemies/ruin-guard.png",
        icon: "../images/icons/ruin-guard.png"
    },
    {
        name: "Ruin Hunter",
        type: "Elite",
        element: "Physical",
        region: "Various",
        description: "An elite enemy found in several regions.",
        image: "../images/enemies/ruin-hunter.png",
        icon: "../images/icons/ruin-hunter.png"
    },
    {
        name: "Ruin Grader",
        type: "Elite",
        element: "Physical",
        region: "Various",
        description: "An elite enemy found in several regions.",
        image: "../images/enemies/ruin-grader.png",
        icon: "../images/icons/ruin-grader.png"
    },
    {
        name: "Pyro Abyss Mage",
        type: "Elite",
        element: "Pyro",
        region: "Various",
        description: "An elite enemy found in several regions.",
        image: "../images/enemies/pyro-abyss-mage.png",
        icon: "../images/icons/pyro-abyss-mage.png"
    },
    {
        name: "Hydro Abyss Mage",
        type: "Elite",
        element: "Hydro",
        region: "Various",
        description: "An elite enemy found in several regions.",
        image: "../images/enemies/hydro-abyss-mage.png",
        icon: "../images/icons/hydro-abyss-mage.png"
    },
    {
        name: "Cryo Abyss Mage",
        type: "Elite",
        element: "Cryo",
        region: "Various",
        description: "An elite enemy found in several regions.",
        image: "../images/enemies/cryo-abyss-mage.png",
        icon: "../images/icons/cryo-abyss-mage.png"
    },
    {
        name: "Electro Abyss Mage",
        type: "Elite",
        element: "Electro",
        region: "Various",
        description: "An elite enemy found in several regions.",
        image: "../images/enemies/electro-abyss-mage.png",
        icon: "../images/icons/electro-abyss-mage.png"
    },
    {
        name: "Abyss Herald",
        type: "Elite",
        element: "Hydro",
        region: "Various",
        description: "An elite enemy found in several regions.",
        image: "../images/enemies/abyss-herald.png",
        icon: "../images/icons/abyss-herald.png"
    },
    {
        name: "Abyss Lector",
        type: "Elite",
        element: "Electro",
        region: "Various",
        description: "An elite enemy found in several regions.",
        image: "../images/enemies/abyss-lector.png",
        icon: "../images/icons/abyss-lector.png"
    },
    {
        name: "Fatui Pyro Agent",
        type: "Elite",
        element: "Pyro",
        region: "Various",
        description: "An elite enemy found in several regions.",
        image: "../images/enemies/fatui-pyro-agent.png",
        icon: "../images/icons/fatui-pyro-agent.png"
    },
    {
        name: "Fatui Electro Cicin Mage",
        type: "Elite",
        element: "Electro",
        region: "Various",
        description: "An elite enemy found in several regions.",
        image: "../images/enemies/fatui-electro-cicin-mage.png",
        icon: "../images/icons/fatui-electro-cicin-mage.png"
    },
    {
        name: "Fatui Cryo Cicin Mage",
        type: "Elite",
        element: "Cryo",
        region: "Various",
        description: "An elite enemy found in several regions.",
        image: "../images/enemies/fatui-cryo-cicin-mage.png",
        icon: "../images/icons/fatui-cryo-cicin-mage.png"
    },
    {
        name: "Mirror Maiden",
        type: "Elite",
        element: "Hydro",
        region: "Various",
        description: "An elite enemy found in several regions.",
        image: "../images/enemies/mirror-maiden.png",
        icon: "../images/icons/mirror-maiden.png"
    },
    {
        name: "Rifthound",
        type: "Elite",
        element: "Multiple",
        region: "Various",
        description: "An elite enemy found in several regions.",
        image: "../images/enemies/rifthound.png",
        icon: "../images/icons/rifthound.png"
    },
    {
        name: "Ruin Scout",
        type: "Elite",
        element: "Physical",
        region: "Sumeru",
        description: "An elite enemy from Sumeru.",
        image: "../images/enemies/ruin-scout.png",
        icon: "../images/icons/ruin-scout.png"
    },
    {
        name: "Black Serpent Knight",
        type: "Elite",
        element: "Multiple",
        region: "Various",
        description: "An elite enemy found in several regions.",
        image: "../images/enemies/black-serpent-knight.png",
        icon: "../images/icons/black-serpent-knight.png"
    },
    {
        name: "Kairagi",
        type: "Elite",
        element: "Multiple",
        region: "Inazuma",
        description: "An elite enemy from Inazuma.",
        image: "../images/enemies/kairagi.png",
        icon: "../images/icons/kairagi.png"
    },
    {
        name: "Shadowy Husk",
        type: "Elite",
        element: "Multiple",
        region: "Various",
        description: "An elite enemy found in several regions.",
        image: "../images/enemies/shadowy-husk.png",
        icon: "../images/icons/shadowy-husk.png"
    },
    {
        name: "Hilichurl",
        type: "Common",
        element: "Physical",
        region: "Various",
        description: "A common enemy found in several regions.",
        image: "../images/enemies/hilichurl.png",
        icon: "../images/icons/hilichurl.png"
    },
    {
        name: "Hilichurl Fighter",
        type: "Common",
        element: "Physical",
        region: "Various",
        description: "A common enemy found in several regions.",
        image: "../images/enemies/hilichurl-fighter.png",
        icon: "../images/icons/hilichurl-fighter.png"
    },
    {
        name: "Hilichurl Shooter",
        type: "Common",
        element: "Physical",
        region: "Various",
        description: "A common enemy found in several regions.",
        image: "../images/enemies/hilichurl-shooter.png",
        icon: "../images/icons/hilichurl-shooter.png"
    },
    {
        name: "Samachurl",
        type: "Common",
        element: "Multiple",
        region: "Various",
        description: "A common enemy found in several regions.",
        image: "../images/enemies/samachurl.png",
        icon: "../images/icons/samachurl.png"
    },
    {
        name: "Mitachurl",
        type: "Common",
        element: "Physical",
        region: "Various",
        description: "A common enemy found in several regions.",
        image: "../images/enemies/mitachurl.png",
        icon: "../images/icons/mitachurl.png"
    },
    {
        name: "Hydro Slime",
        type: "Common",
        element: "Hydro",
        region: "Various",
        description: "A common enemy found in several regions.",
        image: "../images/enemies/hydro-slime.png",
        icon: "../images/icons/hydro-slime.png"
    },
    {
        name: "Pyro Slime",
        type: "Common",
        element: "Pyro",
        region: "Various",
        description: "A common enemy found in several regions.",
        image: "../images/enemies/pyro-slime.png",
        icon: "../images/icons/pyro-slime.png"
    },
    {
        name: "Cryo Slime",
        type: "Common",
        element: "Cryo",
        region: "Various",
        description: "A common enemy found in several regions.",
        image: "../images/enemies/cryo-slime.png",
        icon: "../images/icons/cryo-slime.png"
    },
    {
        name: "Electro Slime",
        type: "Common",
        element: "Electro",
        region: "Various",
        description: "A common enemy found in several regions.",
        image: "../images/enemies/electro-slime.png",
        icon: "../images/icons/electro-slime.png"
    },
    {
        name: "Anemo Slime",
        type: "Common",
        element: "Anemo",
        region: "Various",
        description: "A common enemy found in several regions.",
        image: "../images/enemies/anemo-slime.png",
        icon: "../images/icons/anemo-slime.png"
    },
    {
        name: "Geo Slime",
        type: "Common",
        element: "Geo",
        region: "Various",
        description: "A common enemy found in several regions.",
        image: "../images/enemies/geo-slime.png",
        icon: "../images/icons/geo-slime.png"
    },
    {
        name: "Dendro Slime",
        type: "Common",
        element: "Dendro",
        region: "Various",
        description: "A common enemy found in several regions.",
        image: "../images/enemies/dendro-slime.png",
        icon: "../images/icons/dendro-slime.png"
    },
    {
        name: "Whopperflower",
        type: "Common",
        element: "Multiple",
        region: "Various",
        description: "A common enemy found in several regions.",
        image: "../images/enemies/whopperflower.png",
        icon: "../images/icons/whopperflower.png"
    },
    {
        name: "Treasure Hoarder",
        type: "Common",
        element: "Multiple",
        region: "Various",
        description: "A common enemy found in several regions.",
        image: "../images/enemies/treasure-hoarder.png",
        icon: "../images/icons/treasure-hoarder.png"
    },
    {
        name: "Fatui Skirmisher",
        type: "Common",
        element: "Multiple",
        region: "Various",
        description: "A common enemy found in several regions.",
        image: "../images/enemies/fatui-skirmisher.png",
        icon: "../images/icons/fatui-skirmisher.png"
    },
    {
        name: "Nobushi",
        type: "Common",
        element: "Physical",
        region: "Inazuma",
        description: "A common enemy from Inazuma.",
        image: "../images/enemies/nobushi.png",
        icon: "../images/icons/nobushi.png"
    },
    {
        name: "Specter",
        type: "Common",
        element: "Multiple",
        region: "Inazuma",
        description: "A common enemy from Inazuma.",
        image: "../images/enemies/specter.png",
        icon: "../images/icons/specter.png"
    },
    {
        name: "Floating Fungus",
        type: "Common",
        element: "Multiple",
        region: "Sumeru",
        description: "A common enemy from Sumeru.",
        image: "../images/enemies/floating-fungus.png",
        icon: "../images/icons/floating-fungus.png"
    },
    {
        name: "Eremite",
        type: "Common",
        element: "Multiple",
        region: "Sumeru",
        description: "A common enemy from Sumeru.",
        image: "../images/enemies/eremite.png",
        icon: "../images/icons/eremite.png"
    },
    {
        name: "Primal Construct",
        type: "Common",
        element: "Physical",
        region: "Sumeru",
        description: "A common enemy from Sumeru.",
        image: "../images/enemies/primal-construct.png",
        icon: "../images/icons/primal-construct.png"
    },
    {
        name: "Clockwork Meka",
        type: "Common",
        element: "Physical",
        region: "Fontaine",
        description: "A common enemy from Fontaine.",
        image: "../images/enemies/clockwork-meka.png",
        icon: "../images/icons/clockwork-meka.png"
    },
    {
        name: "Hilichurl Rogue",
        type: "Common",
        element: "Multiple",
        region: "Various",
        description: "A common enemy found in several regions.",
        image: "../images/enemies/hilichurl-rogue.png",
        icon: "../images/icons/hilichurl-rogue.png"
    }
];

export default enemies;
