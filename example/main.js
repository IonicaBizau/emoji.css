window.addEventListener("load", function () {

    var $$ = document.querySelectorAll.bind(document)
      , $ = document.querySelector.bind(document)
      , singleItem = $(".single-item")
      , emojiChars = $(".emoji-chars").innerHTML.split(",").map(function (c) { return c.trim(); })
      ;

    var featured = $$(".wrapper .featured-icon")
      , featuredIconClick = function () {
            var self = this;
            self.classList.add("fadeOut");
            setTimeout(function() {
                self.setAttribute("class", "featured-icon ec " + emojiChars[Math.floor(Math.random() * emojiChars.length)]);
            }, 500);
        }
      ;

    featured[0].addEventListener("click", featuredIconClick);
    featured[1].addEventListener("click", featuredIconClick);
    featured[2].addEventListener("click", featuredIconClick);

    function checkHash() {
        if (location.hash) {
            var iconName = location.hash.substring(6)
              , baseName = iconName.replace(/-tone-\d$/, "")
              , cIcon = iconsCache[baseName]
              , tonesElm = singleItem.querySelector(".tones")
              , tonesCount = cIcon && +cIcon.$.dataset.tones || 0
              ;

            if (emojiChars.indexOf("ec-" + iconName) === -1) {
                return;
            }

            singleItem.querySelector(".title").innerHTML = ".ec-" + iconName;
            singleItem.querySelector(".icon").setAttribute("class", "icon ec ec-" + iconName);
            singleItem.querySelector("pre").innerHTML = "&lt;span class=\"ec ec-" + iconName + "\"&gt;&lt;/span&gt;";

            // Show the skin tone variants, if any
            tonesElm.innerHTML = "";
            for (var t = 0; t <= tonesCount; ++t) {
                var toneName = baseName + (t ? "-tone-" + t : "")
                  , toneElm = document.createElement("a")
                  ;
                toneElm.setAttribute("class", "ec ec-" + toneName);
                toneElm.setAttribute("href", "#icon-" + toneName);
                toneElm.setAttribute("title", ".ec-" + toneName);
                tonesElm.appendChild(toneElm);
            }
            tonesElm.style.display = tonesCount ? "" : "none";

            document.body.setAttribute("class", "single-view");
            return;
        }
        document.body.setAttribute("class", "list-view");
    }

    var itemElms = $$("[data-icon-name]")
      , iconsCache = {}
      ;

    for (var i = 0; i < itemElms.length; ++i) {
        var c = itemElms[i]
          , iconName = c.dataset.iconName.trim()
          , iconKeywords = c.dataset.keywords.split(",").map(function (k) { return k.trim(); })
          ;

        iconKeywords.push(iconName);

        iconsCache[iconName] = { $: c, k: iconKeywords };
    }


    var $featuredWrapper = $("section.featured");
    var $titleWrapper = $("section.title");
    $(".search-input").addEventListener("input", function () {

        var search = this.value.trim().toLowerCase()
          , names = Object.keys(iconsCache)
          ;

        // Go back to the icon list when searching from a single icon page
        if (location.hash) {
            history.pushState(null, "", location.pathname + location.search);
            checkHash();
        }

        if (search) {
            $featuredWrapper.classList.add("closed");
            $titleWrapper.classList.add("closed");
        } else {
            $featuredWrapper.classList.remove("closed");
            $titleWrapper.classList.remove("closed");
        }

        function check(cIcon, s) {
            for (var i = 0; i < cIcon.k.length; ++i) {
                if (cIcon.k[i].indexOf(s) !== -1) {
                    return true;
                }
            }
        }

        for (var i =0; i < names.length; ++i ) {
            var cName = names[i]
              , cIcon = iconsCache[cName]
              ;

            if (check(cIcon, search)) {
                cIcon.$.style.display = "inline-block";
            } else {
                cIcon.$.style.display = "none";
            }
        }
    });

    checkHash();
    window.addEventListener("hashchange", checkHash);
});
