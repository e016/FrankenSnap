/*

    wrapper.js

    Wrappers for Morphic, as gui.js and blocks.js are not included here
     inspired by morphic.js

*/

// TODO: Actually make this!

function ScriptsMorph() {}

function IDE_Morph() {
  // nothing!
}

function SpriteIconMorph() {
  // nothing!
}

function BlockMorph(block) {
  if (typeof block === "string") {
  } else {
    this.type = block.type;
    this.x = block.x;
    this.y = block.y;
    this.id = block.id;
    this.next = null;
    if (block.next) {
        this.next = new BlockMorph(block.next);
        this.next.parent = this;
    }
    this.myInputs = block.inputs || {};
    this.cachedInputs = Object.key(this.myInputs).map((key) => {
        let value = this.myInputs[key];
        this.myInputs[key] = new BlockMorph(value);
    })
  }
}
BlockMorph.prototype.inputs = function () {
    return Object.values(this.myInputs);
}
BlockMorph.prototype.topBlock = function () {
    if (this.parent && this.parent.topBlock) {
        return this.parent.topBlock();
    }
    return this;
};

BlockMorph.prototype.nextBlock = function (block) {
    // set / get the block attached to my bottom
    if (block) {
        //! nothing here yet!
        return null;
    } else {
        return this.next;
    }
};

BlockMorph.prototype.blockSequence = function () {
    var sequence = [this],
        nb = this.nextBlock();
    while (nb) {
        sequence.push(nb);
        nb = nb.nextBlock();
    }
    return sequence;
};

// SpriteMorph monkeypatching

SpriteMorph.prototype.allGenericHatBlocks = function () {
  // currently none yet!
  return [];
};

SpriteMorph.prototype.allHatBlocksForInteraction = function () {
  // currently none yet!
  return [];
};
