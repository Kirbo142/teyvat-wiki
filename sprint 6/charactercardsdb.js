const characters = [
    {
        name: "Aino",
        rarity: 4,
        element: "Hydro",
        region: "Nod-Krai",
        affiliation: "Clink-Clank Krumkake Craftshop",
        description: "She is a child prodigy and the founder of the Clink-Clank Krumkake Craftshop who created Ineffa and many other intricate machinery. She is an orphan and sees her creations and screws as her family.",
        image: "../images/characters/aino.png",
        icon: "../images/icons/aino.png"
    },
    {
        name: "Albedo",
        rarity: 5,
        element: "Geo",
        region: "Mondstadt",
        affiliation: "Knights of Favonius",
        description: "The Chief Alchemist and Captain of the Investigation Team of the Knights of Favonius.",
        image: "../images/characters/albedo.png",
        icon: "../images/icons/albedo.png"
    },
    {
        name: "Alhaitham",
        rarity: 5,
        element: "Dendro",
        region: "Sumeru",
        affiliation: "Sumeru Akademiya",
        description: "The Akademiya's Scribe who values knowledge and rational thinking.",
        image: "../images/characters/alhaitham.png",
        icon: "../images/icons/alhaitham.png"
    },
    {
        name: "Aloy",
        rarity: 5,
        element: "Cryo",
        region: "Unknown",
        affiliation: "Outlander",
        description: "A skilled hunter from another world.",
        image: "../images/characters/aloy.png",
        icon: "../images/icons/aloy.png"
    },
    {
        name: "Alyosha",
        rarity: 4,
        element: "Electro",
        region: "Snezhnaya",
        affiliation: "Rokot",
        description: "He is a renowned hunter hailing from the Snezhnayan tundra, operating alongside his companion Tugarin.",
        image: "../images/characters/alyosha.png",
        icon: "../images/icons/alyosha.png"
    },
    {
        name: "Amber",
        rarity: 4,
        element: "Pyro",
        region: "Mondstadt",
        affiliation: "Knights of Favonius",
        description: "The only remaining Outrider of the Knights of Favonius.",
        image: "../images/characters/amber.png",
        icon: "../images/icons/amber.png"
    },
    {
        name: "Arataki Itto",
        rarity: 5,
        element: "Geo",
        region: "Inazuma",
        affiliation: "Arataki Gang",
        description: "The fearless and energetic leader of the Arataki Gang.",
        image: "../images/characters/arataki-itto.png",
        icon: "../images/icons/arataki-itto.png"
    },
    {
        name: "Arlecchino",
        rarity: 5,
        element: "Pyro",
        region: "Snezhnaya",
        affiliation: "The Fatui Harbingers",
        description: "The Fourth of the Fatui Harbingers, known as The Knave.",
        image: "../images/characters/arlecchino.png",
        icon: "../images/icons/arlecchino.png"
    },
    {
        name: "Baizhu",
        rarity: 5,
        element: "Dendro",
        region: "Liyue",
        affiliation: "Bubu Pharmacy",
        description: "The owner of Bubu Pharmacy who specializes in medicine.",
        image: "../images/characters/baizhu.png",
        icon: "../images/icons/baizhu.png"
    },
    {
        name: "Barbara",
        rarity: 4,
        element: "Hydro",
        region: "Mondstadt",
        affiliation: "Church of Favonius",
        description: "The deaconess of the Church of Favonius and a popular idol.",
        image: "../images/characters/barbara.png",
        icon: "../images/icons/barbara.png"
    },
    {
        name: "Beidou",
        rarity: 4,
        element: "Electro",
        region: "Liyue",
        affiliation: "The Crux",
        description: "The captain of the Crux Fleet.",
        image: "../images/characters/beidou.png",
        icon: "../images/icons/beidou.png"
    },
    {
        name: "Bennett",
        rarity: 4,
        element: "Pyro",
        region: "Mondstadt",
        affiliation: "Adventurers' Guild",
        description: "An unlucky adventurer who leads the team Benny's Adventure Team.",
        image: "../images/characters/bennett.png",
        icon: "../images/icons/bennett.png"
    },
    {
        name: "Candace",
        rarity: 4,
        element: "Hydro",
        region: "Sumeru",
        affiliation: "Aaru Village",
        description: "The guardian of Aaru Village who protects its inhabitants.",
        image: "../images/characters/candace.png",
        icon: "../images/icons/candace.png"
    },
    {
        name: "Charlotte",
        rarity: 4,
        element: "Cryo",
        region: "Fontaine",
        affiliation: "The Steambird",
        description: "A journalist for The Steambird who seeks the truth behind every story.",
        image: "../images/characters/charlotte.png",
        icon: "../images/icons/charlotte.png"
    },
    {
        name: "Chasca",
        rarity: 5,
        element: "Anemo",
        region: "Natlan",
        affiliation: "Flower-Feather Clan",
        description: "A mediator of the Flower-Feather Clan who resolves conflicts.",
        image: "../images/characters/chasca.png",
        icon: "../images/icons/chasca.png"
    },
    {
        name: "Chevreuse",
        rarity: 4,
        element: "Pyro",
        region: "Fontaine",
        affiliation: "Special Security and Surveillance Patrol",
        description: "The captain of the Special Security and Surveillance Patrol.",
        image: "../images/characters/chevreuse.png",
        icon: "../images/icons/chevreuse.png"
    },
    {
        name: "Chiori",
        rarity: 5,
        element: "Geo",
        region: "Inazuma",
        affiliation: "Chioriya Boutique",
        description: "A renowned fashion designer who operates Chioriya Boutique in Fontaine.",
        image: "../images/characters/chiori.png",
        icon: "../images/icons/chiori.png"
    },
    {
        name: "Chongyun",
        rarity: 4,
        element: "Cryo",
        region: "Liyue",
        affiliation: "Exorcists",
        description: "A young exorcist from Liyue who possesses excessive yang energy.",
        image: "../images/characters/chongyun.png",
        icon: "../images/icons/chongyun.png"
    },
    {
        name: "Citlali",
        rarity: 5,
        element: "Cryo",
        region: "Natlan",
        affiliation: "Masters of the Night-Wind",
        description: "An elder of the Masters of the Night-Wind with powerful spiritual abilities.",
        image: "../images/characters/citlali.png",
        icon: "../images/icons/citlali.png"
    },
    {
        name: "Clorinde",
        rarity: 5,
        element: "Electro",
        region: "Fontaine",
        affiliation: "Champion Duelist",
        description: "Fontaine's most formidable Champion Duelist.",
        image: "../images/characters/clorinde.png",
        icon: "../images/icons/clorinde.png"
    },
    {
        name: "Collei",
        rarity: 4,
        element: "Dendro",
        region: "Sumeru",
        affiliation: "Forest Rangers",
        description: "A trainee Forest Ranger working in Avidya Forest.",
        image: "../images/characters/collei.png",
        icon: "../images/icons/collei.png"
    },
    {
        name: "Columbina",
        rarity: 5,
        element: "Hydro",
        region: "Snezhnaya",
        affiliation: "The Fatui Harbingers",
        description: "A mysterious Fatui Harbinger known as The Damselette.",
        image: "../images/characters/columbina.png",
        icon: "../images/icons/columbina.png"
    },
    {
        name: "Cyno",
        rarity: 5,
        element: "Electro",
        region: "Sumeru",
        affiliation: "Matra",
        description: "The General Mahamatra who enforces the rules of the Akademiya.",
        image: "../images/characters/cyno.png",
        icon: "../images/icons/cyno.png"
    },
    {
        name: "Dahlia",
        rarity: 4,
        element: "Hydro",
        region: "Mondstadt",
        affiliation: "Church of Favonius",
        description: "A deacon of the Church of Favonius.",
        image: "../images/characters/dahlia.png",
        icon: "../images/icons/dahlia.png"
    },
    {
        name: "Dehya",
        rarity: 5,
        element: "Pyro",
        region: "Sumeru",
        affiliation: "Eremites",
        description: "A renowned mercenary known as the Flame-Mane.",
        image: "../images/characters/dehya.png",
        icon: "../images/icons/dehya.png"
    },
    {
        name: "Diluc",
        rarity: 5,
        element: "Pyro",
        region: "Mondstadt",
        affiliation: "Dawn Winery",
        description: "The owner of Dawn Winery and a protector of Mondstadt.",
        image: "../images/characters/diluc.png",
        icon: "../images/icons/diluc.png"
    },
    {
        name: "Diona",
        rarity: 4,
        element: "Cryo",
        region: "Mondstadt",
        affiliation: "The Cat's Tail",
        description: "A bartender at The Cat's Tail who despises alcohol.",
        image: "../images/characters/diona.png",
        icon: "../images/icons/diona.png"
    },
    {
        name: "Dori",
        rarity: 4,
        element: "Electro",
        region: "Sumeru",
        affiliation: "The Palace of Alcazarzaray",
        description: "A mysterious merchant who is always looking for Mora.",
        image: "../images/characters/dori.png",
        icon: "../images/icons/dori.png"
    },
    {
        name: "Durin",
        rarity: 5,
        element: "Pyro",
        region: "Mondstadt",
        affiliation: "Hexenzirkel",
        description: "A mysterious dragon connected to Mondstadt's history.",
        image: "../images/characters/durin.png",
        icon: "../images/icons/durin.png"
    },
    {
        name: "Emilie",
        rarity: 5,
        element: "Dendro",
        region: "Fontaine",
        affiliation: "Perfumer",
        description: "A renowned perfumer from Fontaine.",
        image: "../images/characters/emilie.png",
        icon: "../images/icons/emilie.png"
    },
    {
        name: "Escoffier",
        rarity: 5,
        element: "Cryo",
        region: "Fontaine",
        affiliation: "Hotel Debord",
        description: "A renowned chef from Fontaine.",
        image: "../images/characters/escoffier.png",
        icon: "../images/icons/escoffier.png"
    },
    {
        name: "Eula",
        rarity: 5,
        element: "Cryo",
        region: "Mondstadt",
        affiliation: "Knights of Favonius",
        description: "The Captain of the Knights of Favonius Reconnaissance Company.",
        image: "../images/characters/eula.png",
        icon: "../images/icons/eula.png"
    },
    {
        name: "Faruzan",
        rarity: 4,
        element: "Anemo",
        region: "Sumeru",
        affiliation: "Sumeru Akademiya",
        description: "A researcher and professor with expertise in ancient mechanisms.",
        image: "../images/characters/faruzan.png",
        icon: "../images/icons/faruzan.png"
    },
    {
        name: "Fischl",
        rarity: 4,
        element: "Electro",
        region: "Mondstadt",
        affiliation: "Adventurers' Guild",
        description: "An investigator of the Adventurers' Guild who calls herself the Prinzessin der Verurteilung.",
        image: "../images/characters/fischl.png",
        icon: "../images/icons/fischl.png"
    },
    {
        name: "Flins",
        rarity: 5,
        element: "Electro",
        region: "Nod-Krai",
        affiliation: "Lighthouse keepers and pale star corp",
        description: "A Lightkeeper of Nod-Krai, lone guardian of the lighthouse and graveyard on the Final Night Cemetery. Though appearing enigmatic and cold, he is a cultured and courtly gentleman, and one of the last of the Snowland Fae still in Nod-Krai.",
        image: "../images/characters/flins.png",
        icon: "../images/icons/flins.png"
    },
    {
        name: "Freminet",
        rarity: 4,
        element: "Cryo",
        region: "Fontaine",
        affiliation: "House of the Hearth",
        description: "A reserved diver who works for the House of the Hearth.",
        image: "../images/characters/freminet.png",
        icon: "../images/icons/freminet.png"
    },
    {
        name: "Furina",
        rarity: 5,
        element: "Hydro",
        region: "Fontaine",
        affiliation: "Former Hydro Archon",
        description: "A dramatic performer who once served as Fontaine's Hydro Archon.",
        image: "../images/characters/furina.png",
        icon: "../images/icons/furina.png"
    },
    {
        name: "Gaming",
        rarity: 4,
        element: "Pyro",
        region: "Liyue",
        affiliation: "Sword and Strongbox Secure Transport Agency",
        description: "A Wushou dancer who works as a transport guard.",
        image: "../images/characters/gaming.png",
        icon: "../images/icons/gaming.png"
    },
    {
        name: "Ganyu",
        rarity: 5,
        element: "Cryo",
        region: "Liyue",
        affiliation: "Liyue Qixing",
        description: "The secretary of the Liyue Qixing.",
        image: "../images/characters/ganyu.png",
        icon: "../images/icons/ganyu.png"
    },
    {
        name: "Gorou",
        rarity: 4,
        element: "Geo",
        region: "Inazuma",
        affiliation: "Watatsumi Army",
        description: "A general of the Watatsumi Army.",
        image: "../images/characters/gorou.png",
        icon: "../images/icons/gorou.png"
    },
    {
        name: "Hu Tao",
        rarity: 5,
        element: "Pyro",
        region: "Liyue",
        affiliation: "Wangsheng Funeral Parlor",
        description: "The 77th Director of the Wangsheng Funeral Parlor.",
        image: "../images/characters/hu-tao.png",
        icon: "../images/icons/hu-tao.png"
    },
    {
        name: "Iansan",
        rarity: 4,
        element: "Electro",
        region: "Natlan",
        affiliation: "Collective of Plenty",
        description: "Iansan is a fitness instructor and Pilgrimage of the Return of the Sacred Flame Champion Mentor from the Collective of Plenty. She bears the Ancient Name UWZ",
        image: "../images/characters/iansan.png",
        icon: "../images/icons/iansan.png"
    },
    {
        name: "Ifa",
        rarity: 4,
        element: "Anemo",
        region: "Natlan",
        affiliation: "Flower-Feather Clan",
        description: "Cacucu is a Qucusaurus assistant of Ifa's at his clinic and also considers himself Ifa's brother. Cacucu learned several of Ifa's catchphrases and despite fully understanding the human language, can only repeat these catchphrases to communicate due to the limited nature of his vocal cords",
        image: "../images/characters/ifa.png",
        icon: "../images/icons/ifa.png"
    },
    {
        name: "Illuga",
        rarity: 4,
        element: "Geo",
        region: "Nod-Krai",
        affiliation: "Lightkeepers",
        description: "Illuga is the current Squad Leader of a Lightkeeper investigation squad known as the Nightmare Orioles. His past experiences dealing with the Wild Hunt has driven him to care deeply for every squadmate under his command and ensure they never face the same tragedies he once endured.",
        image: "../images/characters/illuga.png",
        icon: "../images/icons/illuga.png"
    },
    {
        name: "Ineffa",
        rarity: 5,
        element: "Electro",
        region: "Nod-Krai",
        affiliation: "Clink-Clank Krumkake Craftshop",
        description: "An intelligent robot created by Aino.",
        image: "../images/characters/ineffa.png",
        icon: "../images/icons/ineffa.png"
    },
    {
        name: "Jahoda",
        rarity: 4,
        element: "Anemo",
        region: "Nod-Krai",
        affiliation: "Curatorium of Secrets",
        description: "A cheerful employee of the Curatorium of Secrets who works for Nefer.",
        image: "../images/characters/jahoda.png",
        icon: "../images/icons/jahoda.png"
    },
    {
        name: "Jean",
        rarity: 5,
        element: "Anemo",
        region: "Mondstadt",
        affiliation: "Knights of Favonius",
        description: "The Acting Grand Master of the Knights of Favonius.",
        image: "../images/characters/jean.png",
        icon: "../images/icons/jean.png"
    },
    {
        name: "Kachina",
        rarity: 4,
        element: "Geo",
        region: "Natlan",
        affiliation: "Children of Echoes",
        description: "A young warrior of the Children of Echoes.",
        image: "../images/characters/kachina.png",
        icon: "../images/icons/kachina.png"
    },
    {
        name: "Kaedehara Kazuha",
        rarity: 5,
        element: "Anemo",
        region: "Inazuma",
        affiliation: "The Crux",
        description: "A wandering samurai from Inazuma.",
        image: "../images/characters/kaedehara-kazuha.png",
        icon: "../images/icons/kaedehara-kazuha.png"
    },
    {
        name: "Kaeya",
        rarity: 4,
        element: "Cryo",
        region: "Mondstadt",
        affiliation: "Knights of Favonius",
        description: "The Cavalry Captain of the Knights of Favonius.",
        image: "../images/characters/kaeya.png",
        icon: "../images/icons/kaeya.png"
    },
    {
        name: "Kamisato Ayaka",
        rarity: 5,
        element: "Cryo",
        region: "Inazuma",
        affiliation: "Yashiro Commission",
        description: "The daughter of the Yashiro Commission's Kamisato Clan.",
        image: "../images/characters/kamisato-ayaka.png",
        icon: "../images/icons/kamisato-ayaka.png"
    },
    {
        name: "Kamisato Ayato",
        rarity: 5,
        element: "Hydro",
        region: "Inazuma",
        affiliation: "Yashiro Commission",
        description: "The head of the Kamisato Clan and the Yashiro Commission.",
        image: "../images/characters/kamisato-ayato.png",
        icon: "../images/icons/kamisato-ayato.png"
    },
    {
        name: "Kaveh",
        rarity: 4,
        element: "Dendro",
        region: "Sumeru",
        affiliation: "Independent Architect",
        description: "A renowned architect known for designing the Palace of Alcazarzaray.",
        image: "../images/characters/kaveh.png",
        icon: "../images/icons/kaveh.png"
    },
    {
        name: "Keqing",
        rarity: 5,
        element: "Electro",
        region: "Liyue",
        affiliation: "Liyue Qixing",
        description: "The Yuheng of the Liyue Qixing.",
        image: "../images/characters/keqing.png",
        icon: "../images/icons/keqing.png"
    },
    {
        name: "Kinich",
        rarity: 5,
        element: "Dendro",
        region: "Natlan",
        affiliation: "Scions of the Canopy",
        description: "A skilled saurian hunter accompanied by the entity Ajaw.",
        image: "../images/characters/kinich.png",
        icon: "../images/icons/kinich.png"
    },
    {
        name: "Kirara",
        rarity: 4,
        element: "Dendro",
        region: "Inazuma",
        affiliation: "Komaniya Express",
        description: "A nekomata courier working for Komaniya Express.",
        image: "../images/characters/kirara.png",
        icon: "../images/icons/kirara.png"
    },
    {
        name: "Klee",
        rarity: 5,
        element: "Pyro",
        region: "Mondstadt",
        affiliation: "Knights of Favonius",
        description: "A young explosives expert known as the Spark Knight.",
        image: "../images/characters/klee.png",
        icon: "../images/icons/klee.png"
    },
    {
        name: "Kujou Sara",
        rarity: 4,
        element: "Electro",
        region: "Inazuma",
        affiliation: "Tenryou Commission",
        description: "A tengu general serving the Raiden Shogun.",
        image: "../images/characters/kujou-sara.png",
        icon: "../images/icons/kujou-sara.png"
    },
    {
        name: "Kuki Shinobu",
        rarity: 4,
        element: "Electro",
        region: "Inazuma",
        affiliation: "Arataki Gang",
        description: "The deputy leader of the Arataki Gang.",
        image: "../images/characters/kuki-shinobu.png",
        icon: "../images/icons/kuki-shinobu.png"
    },
    {
        name: "Lauma",
        rarity: 5,
        element: "Dendro",
        region: "Nod-Krai",
        affiliation: "Frostmoon Scions",
        description: "The Moonchanter of the Frostmoon Scions, with a special affinity for animals and moonlight.",
        image: "../images/characters/lauma.png",
        icon: "../images/icons/lauma.png"
    },
    {
        name: "Lan Yan",
        rarity: 4,
        element: "Anemo",
        region: "Liyue",
        affiliation: "Chenyu Vale",
        description: "A skilled artisan and rattan weaver from Chenyu Vale.",
        image: "../images/characters/lan-yan.png",
        icon: "../images/icons/lan-yan.png"
    },
    {
        name: "Layla",
        rarity: 4,
        element: "Cryo",
        region: "Sumeru",
        affiliation: "Rtawahist Darshan",
        description: "A student of the Akademiya who studies theoretical astrology.",
        image: "../images/characters/layla.png",
        icon: "../images/icons/layla.png"
    },
    {
        name: "Lisa",
        rarity: 4,
        element: "Electro",
        region: "Mondstadt",
        affiliation: "Knights of Favonius",
        description: "The librarian of the Knights of Favonius.",
        image: "../images/characters/lisa.png",
        icon: "../images/icons/lisa.png"
    },
    {
        name: "Linnea",
        rarity: 5,
        element: "Geo",
        region: "Nod-Krai",
        affiliation: "Adventurers' Guild",
        description: "An advisor to the Adventurers' Guild in Nod-Krai.",
        image: "../images/characters/linnea.png",
        icon: "../images/icons/linnea.png"
    },
    {
        name: "Lohen",
        rarity: 5,
        element: "Cryo",
        region: "Mondstadt",
        affiliation: "Knights of Favonius",
        description: "The Vice Captain of the Knights of Favonius Ranged Company, known for his unorthodox tactics.",
        image: "../images/characters/lohen.png",
        icon: "../images/icons/lohen.png"
    },
    {
        name: "Lyney",
        rarity: 5,
        element: "Pyro",
        region: "Fontaine",
        affiliation: "House of the Hearth",
        description: "A famous magician from Fontaine.",
        image: "../images/characters/lyney.png",
        icon: "../images/icons/lyney.png"
    },
    {
        name: "Lynette",
        rarity: 4,
        element: "Anemo",
        region: "Fontaine",
        affiliation: "House of the Hearth",
        description: "A reserved assistant magician and member of the House of the Hearth.",
        image: "../images/characters/lynette.png",
        icon: "../images/icons/lynette.png"
    },
    {
        name: "Manekin",
        rarity: 5,
        element: "Adaptive",
        region: "None",
        affiliation: "Miliastra Wonderland",
        description: "A customizable character from the Miliastra Wonderland mode.",
        image: "../images/characters/manekin.png",
        icon: "../images/icons/manekin.png"
    },
    {
        name: "Mavuika",
        rarity: 5,
        element: "Pyro",
        region: "Natlan",
        affiliation: "People of the Springs",
        description: "The Pyro Archon who leads Natlan.",
        image: "../images/characters/mavuika.png",
        icon: "../images/icons/mavuika.png"
    },
    {
        name: "Mika",
        rarity: 4,
        element: "Cryo",
        region: "Mondstadt",
        affiliation: "Knights of Favonius",
        description: "A surveyor and member of the Knights of Favonius.",
        image: "../images/characters/mika.png",
        icon: "../images/icons/mika.png"
    },
    {
        name: "Mitya",
        rarity: 5,
        element: "Electro",
        region: "Snezhnaya",
        affiliation: "Royal Energy Commission",
        description: "An ingenious energy specialist from Snezhnaya.",
        image: "../images/characters/mitya.png",
        icon: "../images/icons/mitya.png"
    },
    {
        name: "Mona",
        rarity: 5,
        element: "Hydro",
        region: "Mondstadt",
        affiliation: "Astrologist",
        description: "A mysterious astrologist who practices hydromancy.",
        image: "../images/characters/mona.png",
        icon: "../images/icons/mona.png"
    },
    {
        name: "Mualani",
        rarity: 5,
        element: "Hydro",
        region: "Natlan",
        affiliation: "People of the Springs",
        description: "A cheerful guide and watersports expert from Natlan.",
        image: "../images/characters/mualani.png",
        icon: "../images/icons/mualani.png"
    },
    {
        name: "Nahida",
        rarity: 5,
        element: "Dendro",
        region: "Sumeru",
        affiliation: "Sumeru Akademiya",
        description: "The Dendro Archon, also known as Lesser Lord Kusanali.",
        image: "../images/characters/nahida.png",
        icon: "../images/icons/nahida.png"
    },
    {
        name: "Navia",
        rarity: 5,
        element: "Geo",
        region: "Fontaine",
        affiliation: "Spina di Rosula",
        description: "The president of Spina di Rosula.",
        image: "../images/characters/navia.png",
        icon: "../images/icons/navia.png"
    },
    {
        name: "Nefer",
        rarity: 5,
        element: "Dendro",
        region: "Nod-Krai",
        affiliation: "Curatorium of Secrets",
        description: "The owner of the Curatorium of Secrets, who trades in information.",
        image: "../images/characters/nefer.png",
        icon: "../images/icons/nefer.png"
    },
    {
        name: "Neuvillette",
        rarity: 5,
        element: "Hydro",
        region: "Fontaine",
        affiliation: "Court of Fontaine",
        description: "The Iudex of Fontaine and the Chief Justice of the nation.",
        image: "../images/characters/neuvillette.png",
        icon: "../images/icons/neuvillette.png"
    },
    {
        name: "Nilou",
        rarity: 5,
        element: "Hydro",
        region: "Sumeru",
        affiliation: "Zubayr Theater",
        description: "A dancer at the Zubayr Theater.",
        image: "../images/characters/nilou.png",
        icon: "../images/icons/nilou.png"
    },
    {
        name: "Ningguang",
        rarity: 4,
        element: "Geo",
        region: "Liyue",
        affiliation: "Liyue Qixing",
        description: "The Tianquan of the Liyue Qixing and owner of the Jade Chamber.",
        image: "../images/characters/ningguang.png",
        icon: "../images/icons/ningguang.png"
    },
    {
        name: "Noelle",
        rarity: 4,
        element: "Geo",
        region: "Mondstadt",
        affiliation: "Knights of Favonius",
        description: "A maid of the Knights of Favonius who dreams of becoming a knight.",
        image: "../images/characters/noelle.png",
        icon: "../images/icons/noelle.png"
    },
    {
        name: "Odette",
        rarity: 5,
        element: "Cryo",
        region: "Snezhnaya",
        affiliation: "Korolevskiy Troupe",
        description: "A famous ballerina from Snezhnaya who is also a member of the Fatui.",
        image: "../images/characters/odette.png",
        icon: "../images/icons/odette.png"
    },
    {
        name: "Ororon",
        rarity: 4,
        element: "Electro",
        region: "Natlan",
        affiliation: "Masters of the Night-Wind",
        description: "A member of the Masters of the Night-Wind with a close connection to the spirits.",
        image: "../images/characters/ororon.png",
        icon: "../images/icons/ororon.png"
    },
    {
        name: "Prune",
        rarity: 4,
        element: "Anemo",
        region: "Mondstadt",
        affiliation: "Witch Hunter",
        description: "A young Witch Hunter who travelled from Nod-Krai to track down a witch.",
        image: "../images/characters/prune.png",
        icon: "../images/icons/prune.png"
    },
    {
        name: "Qiqi",
        rarity: 5,
        element: "Cryo",
        region: "Liyue",
        affiliation: "Bubu Pharmacy",
        description: "A zombie who works as an herbalist's apprentice at Bubu Pharmacy.",
        image: "../images/characters/qiqi.png",
        icon: "../images/icons/qiqi.png"
    },
    {
        name: "Raiden Shogun",
        rarity: 5,
        element: "Electro",
        region: "Inazuma",
        affiliation: "Inazuma Shogunate",
        description: "The vessel of the Electro Archon, who rules Inazuma.",
        image: "../images/characters/raiden-shogun.png",
        icon: "../images/icons/raiden-shogun.png"
    },
    {
        name: "Razor",
        rarity: 4,
        element: "Electro",
        region: "Mondstadt",
        affiliation: "Wolvendom",
        description: "A boy raised by wolves who lives in Wolvendom.",
        image: "../images/characters/razor.png",
        icon: "../images/icons/razor.png"
    },
    {
        name: "Rosaria",
        rarity: 4,
        element: "Cryo",
        region: "Mondstadt",
        affiliation: "Church of Favonius",
        description: "A nun of the Church of Favonius who rarely attends church activities.",
        image: "../images/characters/rosaria.png",
        icon: "../images/icons/rosaria.png"
    },
    {
        name: "Sandrone",
        rarity: 5,
        element: "Cryo",
        region: "Snezhnaya",
        affiliation: "The Fatui Harbingers",
        description: "A mysterious Fatui Harbinger known as Marionette.",
        image: "../images/characters/sandrone.png",
        icon: "../images/icons/sandrone.png"
    },
    {
        name: "Sangonomiya Kokomi",
        rarity: 5,
        element: "Hydro",
        region: "Inazuma",
        affiliation: "Watatsumi Island",
        description: "The Divine Priestess of Watatsumi Island.",
        image: "../images/characters/sangonomiya-kokomi.png",
        icon: "../images/icons/sangonomiya-kokomi.png"
    },
    {
        name: "Sayu",
        rarity: 4,
        element: "Anemo",
        region: "Inazuma",
        affiliation: "Shuumatsuban",
        description: "A ninja of the Shuumatsuban who dreams of growing taller.",
        image: "../images/characters/sayu.png",
        icon: "../images/icons/sayu.png"
    },
    {
        name: "Sethos",
        rarity: 4,
        element: "Electro",
        region: "Sumeru",
        affiliation: "Temple of Silence",
        description: "The leader of the Temple of Silence.",
        image: "../images/characters/sethos.png",
        icon: "../images/icons/sethos.png"
    },
    {
        name: "Shenhe",
        rarity: 5,
        element: "Cryo",
        region: "Liyue",
        affiliation: "Cloud Retainer",
        description: "A human disciple of an adeptus.",
        image: "../images/characters/shenhe.png",
        icon: "../images/icons/shenhe.png"
    },
    {
        name: "Shikanoin Heizou",
        rarity: 4,
        element: "Anemo",
        region: "Inazuma",
        affiliation: "Tenryou Commission",
        description: "A young detective working for the Tenryou Commission.",
        image: "../images/characters/shikanoin-heizou.png",
        icon: "../images/icons/shikanoin-heizou.png"
    },
    {
        name: "Sigewinne",
        rarity: 5,
        element: "Hydro",
        region: "Fontaine",
        affiliation: "Fortress of Meropide",
        description: "The head nurse of the Fortress of Meropide infirmary.",
        image: "../images/characters/sigewinne.png",
        icon: "../images/icons/sigewinne.png"
    },
    {
        name: "Skirk",
        rarity: 5,
        element: "Cryo",
        region: "Unknown",
        affiliation: "Unknown",
        description: "A mysterious warrior who was Tartaglia's master.",
        image: "../images/characters/skirk.png",
        icon: "../images/icons/skirk.png"
    },
    {
        name: "Sucrose",
        rarity: 4,
        element: "Anemo",
        region: "Mondstadt",
        affiliation: "Knights of Favonius",
        description: "An alchemist who specializes in bio-alchemy.",
        image: "../images/characters/sucrose.png",
        icon: "../images/icons/sucrose.png"
    },
    {
        name: "Tartaglia",
        rarity: 5,
        element: "Hydro",
        region: "Snezhnaya",
        affiliation: "The Fatui Harbingers",
        description: "The Eleventh of the Fatui Harbingers, also known as Childe.",
        image: "../images/characters/tartaglia.png",
        icon: "../images/icons/tartaglia.png"
    },
    {
        name: "Thoma",
        rarity: 4,
        element: "Pyro",
        region: "Inazuma",
        affiliation: "Yashiro Commission",
        description: "The housekeeper of the Kamisato Clan.",
        image: "../images/characters/thoma.png",
        icon: "../images/icons/thoma.png"
    },
    {
        name: "Tighnari",
        rarity: 5,
        element: "Dendro",
        region: "Sumeru",
        affiliation: "Forest Rangers",
        description: "The Forest Watcher of Avidya Forest.",
        image: "../images/characters/tighnari.png",
        icon: "../images/icons/tighnari.png"
    },
    {
        name: "Valeriy",
        rarity: 4,
        element: "Electro",
        region: "Snezhnaya",
        affiliation: "Special Assignments Battalion",
        description: "A major who commands the Special Assignments Battalion.",
        image: "../images/characters/valeriy.png",
        icon: "../images/icons/valeriy.png"
    },
    {
        name: "Varesa",
        rarity: 5,
        element: "Electro",
        region: "Natlan",
        affiliation: "Collective of Plenty",
        description: "A cheerful warrior from the Collective of Plenty who loves food.",
        image: "../images/characters/varesa.png",
        icon: "../images/icons/varesa.png"
    },
    {
        name: "Varka",
        rarity: 5,
        element: "Anemo",
        region: "Mondstadt",
        affiliation: "Knights of Favonius",
        description: "The Grand Master of the Knights of Favonius.",
        image: "../images/characters/varka.png",
        icon: "../images/icons/varka.png"
    },
    {
        name: "Venti",
        rarity: 5,
        element: "Anemo",
        region: "Mondstadt",
        affiliation: "The Seven",
        description: "The Anemo Archon who travels Mondstadt as a bard.",
        image: "../images/characters/venti.png",
        icon: "../images/icons/venti.png"
    },
    {
        name: "Vesna",
        rarity: 5,
        element: "Anemo",
        region: "Snezhnaya",
        affiliation: "Druzhna",
        description: "The commander of the Druzhna, who directly serves the Tsaritsa.",
        image: "../images/characters/vesna.png",
        icon: "../images/icons/vesna.png"
    },
    {
        name: "Vodyanitsa",
        rarity: 5,
        element: "Hydro",
        region: "Snezhnaya",
        affiliation: "Korolevskiy Troupe",
        description: "The Prima Donna of the Korolevskiy Troupe.",
        image: "../images/characters/vodyanitsa.png",
        icon: "../images/icons/vodyanitsa.png"
    },
    {
        name: "Wanderer",
        rarity: 5,
        element: "Anemo",
        region: "Sumeru",
        affiliation: "Independent",
        description: "A wanderer with a mysterious past who once belonged to the Fatui Harbingers.",
        image: "../images/characters/wanderer.png",
        icon: "../images/icons/wanderer.png"
    },
    {
        name: "Wriothesley",
        rarity: 5,
        element: "Cryo",
        region: "Fontaine",
        affiliation: "Fortress of Meropide",
        description: "The administrator of the Fortress of Meropide.",
        image: "../images/characters/wriothesley.png",
        icon: "../images/icons/wriothesley.png"
    },
    {
        name: "Xiangling",
        rarity: 4,
        element: "Pyro",
        region: "Liyue",
        affiliation: "Wanmin Restaurant",
        description: "A talented chef who runs the kitchen at Wanmin Restaurant.",
        image: "../images/characters/xiangling.png",
        icon: "../images/icons/xiangling.png"
    },
    {
        name: "Xianyun",
        rarity: 5,
        element: "Anemo",
        region: "Liyue",
        affiliation: "Adepti",
        description: "An adeptus known as Cloud Retainer who now lives among humans.",
        image: "../images/characters/xianyun.png",
        icon: "../images/icons/xianyun.png"
    },
    {
        name: "Xiao",
        rarity: 5,
        element: "Anemo",
        region: "Liyue",
        affiliation: "Adepti",
        description: "An adeptus and the last surviving member of the five foremost Yakshas.",
        image: "../images/characters/xiao.png",
        icon: "../images/icons/xiao.png"
    },
    {
        name: "Xilonen",
        rarity: 5,
        element: "Geo",
        region: "Natlan",
        affiliation: "Children of Echoes",
        description: "A masterful blacksmith from the Children of Echoes.",
        image: "../images/characters/xilonen.png",
        icon: "../images/icons/xilonen.png"
    },
    {
        name: "Xingqiu",
        rarity: 4,
        element: "Hydro",
        region: "Liyue",
        affiliation: "Feiyun Commerce Guild",
        description: "The second son of the Feiyun Commerce Guild and an avid reader.",
        image: "../images/characters/xingqiu.png",
        icon: "../images/icons/xingqiu.png"
    },
    {
        name: "Xinyan",
        rarity: 4,
        element: "Pyro",
        region: "Liyue",
        affiliation: "Musician",
        description: "A rock musician who performs throughout Liyue.",
        image: "../images/characters/xinyan.png",
        icon: "../images/icons/xinyan.png"
    },
    {
        name: "Yae Miko",
        rarity: 5,
        element: "Electro",
        region: "Inazuma",
        affiliation: "Grand Narukami Shrine",
        description: "The Guuji of the Grand Narukami Shrine and editor-in-chief of Yae Publishing House.",
        image: "../images/characters/yae-miko.png",
        icon: "../images/icons/yae-miko.png"
    },
    {
        name: "Yanfei",
        rarity: 4,
        element: "Pyro",
        region: "Liyue",
        affiliation: "Legal Advisor",
        description: "A legal adviser who works in Liyue Harbor.",
        image: "../images/characters/yanfei.png",
        icon: "../images/icons/yanfei.png"
    },
    {
        name: "Yaoyao",
        rarity: 4,
        element: "Dendro",
        region: "Liyue",
        affiliation: "Adepti",
        description: "A young disciple of the adepti.",
        image: "../images/characters/yaoyao.png",
        icon: "../images/icons/yaoyao.png"
    },
    {
        name: "Yelan",
        rarity: 5,
        element: "Hydro",
        region: "Liyue",
        affiliation: "Ministry of Civil Affairs",
        description: "A mysterious intelligence agent who works for the Ministry of Civil Affairs.",
        image: "../images/characters/yelan.png",
        icon: "../images/icons/yelan.png"
    },
    {
        name: "Yoimiya",
        rarity: 5,
        element: "Pyro",
        region: "Inazuma",
        affiliation: "Naganohara Fireworks",
        description: "The owner of Naganohara Fireworks and a talented fireworks maker.",
        image: "../images/characters/yoimiya.png",
        icon: "../images/icons/yoimiya.png"
    },
    {
        name: "Yumemizuki Mizuki",
        rarity: 5,
        element: "Anemo",
        region: "Inazuma",
        affiliation: "Aisa Bathhouse",
        description: "A psychologist and traditional dream therapist.",
        image: "../images/characters/yumemizuki-mizuki.png",
        icon: "../images/icons/yumemizuki-mizuki.png"
    },
    {
        name: "Yun Jin",
        rarity: 4,
        element: "Geo",
        region: "Liyue",
        affiliation: "Yun-Han Opera Troupe",
        description: "A famous opera singer and director of the Yun-Han Opera Troupe.",
        image: "../images/characters/yun-jin.png",
        icon: "../images/icons/yun-jin.png"
    },
    {
        name: "Zhongli",
        rarity: 5,
        element: "Geo",
        region: "Liyue",
        affiliation: "Wangsheng Funeral Parlor",
        description: "A consultant at the Wangsheng Funeral Parlor who is secretly the Geo Archon.",
        image: "../images/characters/zhongli.png",
        icon: "../images/icons/zhongli.png"
    },
    {
        name: "Zibai",
        rarity: 5,
        element: "Geo",
        region: "Liyue",
        affiliation: "Liyue Harbor",
        description: "The White Horse Adeptus from the legends of Liyue.",
        image: "../images/characters/zibai.png",
        icon: "../images/icons/zibai.png"
    }
];

export default characters;