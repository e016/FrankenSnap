/*

    wrapper.js

    Wrappers for Morphic, as gui.js and blocks.js are not included here
     inspired by morphic.js

*/

Color.hexToColor = function (hex) {
  let cleanHex = hex.replace(/^#/, "");
  const r = parseInt(cleanHex.substring(0, 2), 16);
  const g = parseInt(cleanHex.substring(2, 4), 16);
  const b = parseInt(cleanHex.substring(4, 6), 16);
  return new Color(r, g, b);
};

function ScriptsMorph() {}

function IDE_Morph() {
  // nothing!
}

function SyntaxElementMorph() {
  // nothing!
}

SyntaxElementMorph.prototype.fontSize = 14;
SyntaxElementMorph.prototype.scale = 1;

function SpriteIconMorph() {
  // nothing!
}

function CommandSlotMorph() {
  // nothing!
}

function ReporterSlotMorph() {
  // nothing!
}

function HatBlockMorph() {
  // nothing!
}

function CSlotMorph(nb) {
  this._nb = nb;
  this._nb.parent = this;
  this.fields = {};
  this.fields.NESTED_BLOCK = nb;
  this.isStatic = true;
}

CSlotMorph.prototype.nestedBlock = function () {
  return this._nb;
};

CSlotMorph.prototype.evaluate = function () {
  return this.nestedBlock();
};

CSlotMorph.prototype.fullCopy = function () {
  return new CSlotMorph(this.nestedBlock());
};

CSlotMorph.prototype.parentThatIsA = function () {
  return this.parent;
};

function BlockMorph(block) {
  this.init(block);
}
BlockMorph.isCommand = function (block) {
  if (!(block instanceof BlockMorph)) {
    return false;
  }
  let csv = block.data.split(",");
  return !csv.includes("REPORTER") && !csv.includes("RING");
};
BlockMorph.isReporter = function (block) {
  if (BlockMorph.isMultiArg(block)) {
    return false;
  }
  if (!(block instanceof BlockMorph)) {
    return false;
  }
  let csv = block.data.split(",");
  return csv.includes("REPORTER");
};
BlockMorph.isHat = function (block) {
  return false; // wait till we add hat blocks
};
BlockMorph.isCommand = function (block) {
  return !BlockMorph.isReporter(block) && !BlockMorph.isHat(block); // wait till we add hat blocks
};
BlockMorph.isRing = function (block) {
  if (!(block instanceof BlockMorph)) {
    return false;
  }
  let csv = block.data.split(",");
  return csv.includes("RING");
};
BlockMorph.isMultiArg = function (block) {
  return block instanceof BlockMorph && block.selector == "constantMultiArg";
};
BlockMorph.prototype.getBlockKey = function (value) {
  let key = value.block ? "block" : "shadow";
  return value[key];
};
BlockMorph.prototype.init = function (block) {
  if (!(typeof block === "string" || isNil(block))) {
    this.selector = block.type || "";
    this.type = this.selector;
    this.x = block.x || 0;
    this.y = block.y || 0;
    this.id = block.id || "";
    this.data = block.data || "";
    if (BlockMorph.isReporter(this) && !BlockMorph.isMultiArg(this)) {
      this.setIsUnevaluated();
    }
    this.extraState = block.extraState || {};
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
      let block = new BlockMorph(value[blockKey]);
      value[blockKey] =
        BlockMorph.isReporter(block) || BlockMorph.isMultiArg(block)
          ? block
          : new CSlotMorph(block);
      value[blockKey].parent = this;
    });
    this.cachedInputs = Object.keys(this.myInputs)
      .filter((key) => this.myInputs[key])
      .map((key) => {
        let blockKey = this.myInputs[key].block ? "block" : "shadow";
        let block = this.myInputs[key][blockKey];
        return block;
      });
  }
};
BlockMorph.prototype.fullImage = function () {
  let temp = new Morph();
  temp.color = new Color(255, 255, 0);
  return temp.fullImage();
};
BlockMorph.prototype.isEmptySlot = function () {
  if (this.selector.includes("constant")) {
    return [undefined, null, ""].includes(Object.values(this.fields)[0]);
  }
  return false;
};
BlockMorph.prototype.allEmptySlots = function () {
  // answer empty input slots of all children excluding myself,
  // but omit those in nested rings (lambdas) and JS-Function primitives.
  // Used by the evaluator when binding implicit formal parameters
  // to empty input slots
  var empty = [];
  if (
    !(BlockMorph.isRing(this)) &&
    // disregard custom C-slots, because they should be treated as
    // rings. Commented out for now...
    // !(this instanceof CSlotMorph && !this.isStatic) &&
    this.selector !== "reportJSFunction"
  ) {
    this.inputs().forEach((input) => {
      if (input.isEmptySlot && input.isEmptySlot() && !BlockMorph.isMultiArg(input)) {
        empty.push(input);
      } else if (input.allEmptySlots) {
        empty = empty.concat(input.allEmptySlots());
      }
    });
  }
  return empty;
};
BlockMorph.prototype.inputs = function () {
  return this.cachedInputs;
};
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
};

BlockMorph.prototype.addErrorHighlight = function () {
  // nothing!
};

BlockMorph.prototype.fullCopy = function () {
  return this;
};

BlockMorph.prototype.show = function () {
  // nothing
};

BlockMorph.prototype.setIsUnevaluated = function () {
  this.isUnevaluated = () => {
    return this.parent.selector.startsWith("reify");
    // answer whether my parent block's slot is designated to be of an
    // 'unevaluated' kind, denoting a spedial form
    var spec = ""; //this.getSlotSpec();
    return (
      spec === "%anyUE" ||
      spec === "%boolUE" ||
      spec === "%nUE" ||
      spec === "%f"
    );
  };
};

BlockMorph.prototype.contents = function () {
  if (!BlockMorph.isRing(this)) {
    return null;
  }
  return this.inputs()[0];
};

// MultiArgMorph

function MultiArgMorph(block) {
  BlockMorph.prototype.init.call(this, block);
}

// ArgLabelMorph

function ArgLabelMorph(block) {
  this.block = block;
}

// RingMorph

RingMorph.prototype = new BlockMorph();
RingMorph.prototype.constructor = RingMorph;
RingMorph.uber = BlockMorph.prototype;

// BooleanSlotMorph preferences settings

RingMorph.prototype.isTernary = false;

// BooleanSlotMorph instance creation:

function RingMorph(block) {
  this.init(block);
}

RingMorph.prototype.init = function (block) {
  RingMorph.uber.init.call(this, block);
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

// BooleanSlotMorph, for bubbles and variable watchers

var BooleanSlotMorph;

BooleanSlotMorph.prototype = new Morph();
BooleanSlotMorph.prototype.constructor = BooleanSlotMorph;
BooleanSlotMorph.uber = Morph.prototype;

// BooleanSlotMorph preferences settings

BooleanSlotMorph.prototype.isTernary = false;

// BooleanSlotMorph instance creation:

function BooleanSlotMorph(initialValue) {
  this.init(initialValue);
}

BooleanSlotMorph.prototype.init = function (initialValue) {
  this.value = typeof initialValue === "boolean" ? initialValue : null;
  this.isUnevaluated = false;
  this.progress = 0; // for animation state, not persisted
  BooleanSlotMorph.uber.init.call(this);
  this.alpha = 1;
  this.fontSize = 14;
  this.fixLayout();
};

BooleanSlotMorph.prototype.toString = function (initialValue) {
  return "a BooleanSlotMorph()";
};

BooleanSlotMorph.prototype.fixLayout = function () {
  this.setExtent(new Point(this.textLabelExtent().x, 20));
};

BooleanSlotMorph.prototype.render = function (ctx) {
  ctx.font = new StringMorph(null, this.fontSize, null, true).font();
  ctx.textAlign = "left";
  ctx.fillStyle = this.value ? "rgb(0, 255, 0)" : "rgb(255, 0, 0)";
  ctx.fillRect(0, 0, this.width(), this.height());
};

BooleanSlotMorph.prototype.textLabelExtent = function () {
  var t, f;
  t = new StringMorph(
    localize("true"),
    this.fontSize,
    null,
    true, // bold
  );
  f = new StringMorph(
    localize("false"),
    this.fontSize,
    null,
    true, // bold
  );
  return new Point(Math.max(t.width(), f.width()), t.height());
};
