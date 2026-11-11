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

function CommandSlotMorph() {
  // nothing!
}

function ReporterSlotMorph() {
  // nothing!
}

function CSlotMorph() {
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
        this.next = new BlockMorph(block.next.block);
        this.next.parent = this;
    }
    this.myInputs = block.inputs || {};
    this.fields = block.fields || {};
    Object.keys(this.myInputs).forEach((key) => {
        let value = this.myInputs[key];
        let blockKey = value.block ? "block" : "shadow";
        this.myInputs[key][blockKey] = new BlockMorph(value[blockKey]);
        this.myInputs[key].parent = this;
    })
    this.cachedInputs = Object.keys(this.myInputs).map((key) => {
      let blockKey = this.myInputs[key].block ? "block" : "shadow";
        return this.myInputs[key][blockKey];
    })
  }
}
BlockMorph.prototype.inputs = function () {
    return this.cachedInputs;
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

BlockMorph.prototype.removeHighlight = function () {
    // nothing!
}

BlockMorph.prototype.addErrorHighlight = function () {
    // nothing!
}

// SpriteMorph monkeypatching

SpriteMorph.prototype.allGenericHatBlocks = function () {
  // currently none yet!
  return [];
};

SpriteMorph.prototype.allHatBlocksForInteraction = function () {
  // currently none yet!
  return [];
};
