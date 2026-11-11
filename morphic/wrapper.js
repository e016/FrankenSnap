/*

    wrapper.js

    Wrappers for Morphic, as gui.js and blocks.js are not included here
     inspired by morphic.js

*/

// TODO: Actually make this!

function ScriptsMorph() {

}

function IDE_Morph () {
    // nothing!
}

function SpriteIconMorph () {
    // nothing!
}

// SpriteMorph monkeypatching

SpriteMorph.prototype.allGenericHatBlocks = function () {
    // currently none yet!
    return [];
}

SpriteMorph.prototype.allHatBlocksForInteraction = function () {
    // currently none yet!
    return [];
}