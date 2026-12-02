// Artifacts page: sets are grouped by region, and clicking a set opens a carousel of its five pieces.
(function () {
    var data = window.ARTIFACT_DATA;
    if (!data) return;

    var SLOTS = [
        { key: "flower", name: "Flower of Life" },
        { key: "plume", name: "Plume of Death" },
        { key: "sands", name: "Sands of Eon" },
        { key: "goblet", name: "Goblet of Eonothem" },
        { key: "circlet", name: "Circlet of Logos" }
    ];
    // Region colors, the same as the buttons on the main page
    var COLORS = { "Mondstadt": "#2a8c82", "Liyue": "#9a6f1c", "Inazuma": "#7b4fb0", "Sumeru": "#4c7f2a",
                   "Fontaine": "#2f6fb5", "Natlan": "#c2571f", "Nod-Krai": "#7d6a45", "Snezhnaya": "#357f9e" };

    var groups = document.getElementById("artifactGroups");
    var bar = document.getElementById("regionFilters");
    var dialog = document.getElementById("artifactDialog");
    var track = document.getElementById("carouselTrack");
    var dots = document.getElementById("carouselDots");
    var caption = document.getElementById("carouselCaption");
    var index = 0, current = null;

    // A picture, or a placeholder when the file does not exist yet
    function picture(set, slot) {
        var img = document.createElement("img");
        img.alt = slot.name + " from " + set.name;
        img.addEventListener("error", function () {
            var ph = document.createElement("span");
            ph.className = "placeholder";
            ph.textContent = slot.name;
            img.replaceWith(ph);
        });
        img.src = "../images/artifacts/" + set.slug + "/" + slot.key + ".png";
        return img;
    }

    // ----- Region groups with one card per set (it shows only the first piece) -----
    var filters = ["All"];
    data.regions.forEach(function (region) {
        var sets = data.sets.filter(function (s) { return s.region === region; });
        if (!sets.length) return;
        filters.push(region);

        var section = document.createElement("section");
        section.className = "region-group";
        section.dataset.region = region;
        section.style.setProperty("--rc", COLORS[region] || "#6b4a8a");
        var h2 = document.createElement("h2");
        h2.textContent = region;
        var list = document.createElement("ul");
        list.className = "set-grid";

        sets.forEach(function (set) {
            var li = document.createElement("li");
            var card = document.createElement("button");
            card.className = "set-card";
            card.type = "button";
            var thumb = document.createElement("span");
            thumb.className = "set-thumb";
            thumb.appendChild(picture(set, SLOTS[0]));
            var name = document.createElement("span");
            name.className = "set-name";
            name.textContent = set.name;
            card.appendChild(thumb);
            card.appendChild(name);
            card.addEventListener("click", function () { openSet(set); });
            li.appendChild(card);
            list.appendChild(li);
        });
        section.appendChild(h2);
        section.appendChild(list);
        groups.appendChild(section);
    });

    // ----- Region filter buttons -----
    filters.forEach(function (region) {
        var chip = document.createElement("button");
        chip.className = "chip" + (region === "All" ? " active" : "");
        chip.textContent = region;
        chip.addEventListener("click", function () {
            bar.querySelectorAll(".chip").forEach(function (c) { c.classList.remove("active"); });
            chip.classList.add("active");
            groups.querySelectorAll(".region-group").forEach(function (g) {
                g.hidden = region !== "All" && g.dataset.region !== region;
            });
        });
        bar.appendChild(chip);
    });

    // ----- Pop-up with the carousel -----
    function openSet(set) {
        current = set;
        dialog.style.setProperty("--rc", COLORS[set.region] || "#6b4a8a");
        document.getElementById("dialogTitle").textContent = set.name;
        document.getElementById("dialogRegion").textContent = set.region;

        track.textContent = "";
        dots.textContent = "";
        SLOTS.forEach(function (slot, i) {
            var slide = document.createElement("div");
            slide.className = "carousel-slide";
            slide.appendChild(picture(set, slot));
            track.appendChild(slide);

            var dot = document.createElement("button");
            dot.className = "dot";
            dot.type = "button";
            dot.setAttribute("aria-label", slot.name);
            dot.addEventListener("click", function () { show(i); });
            dots.appendChild(dot);
        });

        var bonus = document.getElementById("dialogBonus");
        bonus.textContent = "";
        function line(label, text) {
            var p = document.createElement("p");
            var b = document.createElement("strong");
            b.textContent = label + " ";
            p.appendChild(b);
            p.appendChild(document.createTextNode(text));
            bonus.appendChild(p);
        }
        if (set.two || set.four) {
            line("2 pieces:", set.two || "-");
            line("4 pieces:", set.four || "-");
        } else {
            line("Set effects:", "not added yet.");
        }

        show(0);
        dialog.showModal();
    }

    function show(i) {
        index = (i + SLOTS.length) % SLOTS.length;
        track.style.transform = "translateX(" + (-100 * index) + "%)";
        caption.textContent = SLOTS[index].name + " (" + (index + 1) + " of " + SLOTS.length + ")";
        dots.querySelectorAll(".dot").forEach(function (d, n) { d.classList.toggle("active", n === index); });
    }

    document.getElementById("prevPiece").addEventListener("click", function () { show(index - 1); });
    document.getElementById("nextPiece").addEventListener("click", function () { show(index + 1); });
    document.getElementById("dialogClose").addEventListener("click", function () { dialog.close(); });
    // Click on the dark background closes the pop-up
    dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
    document.addEventListener("keydown", function (e) {
        if (!dialog.open) return;
        if (e.key === "ArrowLeft") show(index - 1);
        if (e.key === "ArrowRight") show(index + 1);
    });
})();
