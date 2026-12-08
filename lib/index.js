// Dependencies
const EmojiLib = require("emojilib")
    , IterateObject = require("iterate-object")
    ;

const CLASS_PREFIX = "ec"
    , VARIATION_SELECTOR_16 = "️"
    , EMOJI_PRESENTATION = /\p{Emoji_Presentation}/u
    , SKIN_TONES = EmojiLib.fitzpatrick_scale_modifiers
    ;

/**
 * Adds a skin tone modifier to an emoji character, right after its
 * base code point (e.g. `👨‍🍳` + `🏾` → `👨🏾‍🍳`).
 */
const addSkinTone = (char, tone) => {
    const codePoints = Array.from(char)
        , base = codePoints.shift()
        ;

    // The modifier replaces the emoji presentation selector, if any
    if (codePoints[0] === VARIATION_SELECTOR_16) {
        codePoints.shift();
    }

    return base + tone + codePoints.join("");
};

// Add the css codes
IterateObject(EmojiLib.lib, (v, k) => {
    if (!v.char) {
        delete EmojiLib.lib[k];
        return;
    }

    v.name = k;
    v.name = v.name
                .replace(/\+/g, "plus")
                .replace(/\_/g, "-")
                .trim()
                ;

    // Request the colored (emoji) presentation for characters
    // which are displayed as monochrome text by default (e.g. 🏳)
    if (Array.from(v.char).length === 1 && !EMOJI_PRESENTATION.test(v.char)) {
        v.char += VARIATION_SELECTOR_16;
    }

    v.className = CLASS_PREFIX + "-" + v.name;

    v.prefix = CLASS_PREFIX;
    v.code = Array.from(v.char).map(c => c.codePointAt(0).toString(16)).join(" ");
    v.css = v.code.split(" ").map(c => "\\" + c).join(" ");

    // Skin tone variants (e.g. `ec-man-technologist-tone-4`)
    v.tones = v.fitzpatrick_scale ? SKIN_TONES.map((tone, i) => ({
        name: v.name + "-tone-" + (i + 1)
      , className: v.className + "-tone-" + (i + 1)
      , char: addSkinTone(v.char, tone)
    })) : [];
});

module.exports = EmojiLib.lib
