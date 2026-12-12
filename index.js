function main() {
  // Set up UI elements and inject Blockly
  const codeDiv = document.getElementById("generatedCode");
  const outputDiv = document.getElementById("output");
  const blocklyDiv = document.getElementById("blocklyDiv");

  codeDiv.onchange = () => {
    try {
      Blockly.Events.disable();
      Blockly.serialization.workspaces.load(JSON.parse(codeDiv.value), workspace, false);
      Blockly.Events.enable();
      runCode();
    } catch (e) {
      console.error(e);
    }
  }

  registerFieldAngle();
  registerFieldColour();
  Blockly.common.defineBlocks(
    Blockly.common.createBlockDefinitionsFromJsonArray(blocks),
  );

  Blockly.Extensions.registerMutator(
    'dropdown_mutator', 
    DROPDOWN_MIXIN
  );

  Blockly.Extensions.register('number_field_validation', NUMBER_FIELD_VALIDATION);

  Object.keys(Blockly.Blocks).forEach((type) => {
    let originalBlockFun = Blockly.Blocks[type].init;
    let hasMutator = type === "constantMultiArg";
    Blockly.Blocks[type].init = function (...args) {
      let returnVal = originalBlockFun.call(this, ...args);
      let blockDefinition = blocks.find((e) => e.type === this.type) || {};
      if (blockDefinition.output !== undefined) {
        this.data = "REPORTER";
        if (blockDefinition?.IS_RING !== undefined) {
          this.data = "REPORTER,RING";
        }
      };
      if (hasMutator) {
        this.setMutator(
          new Blockly.icons.MutatorIcon(['_lists_create_with_item'], this),
        )
      }
      return returnVal;
    };
    if (hasMutator) {
      Object.keys(MULTI_ARG_MUTATOR).forEach((key) => {
        Blockly.Blocks[type][key] = MULTI_ARG_MUTATOR[key]
      });
    }
  })
  
  const ws = Blockly.inject(blocklyDiv, {
    toolbox,
    startHats: true,
    comments: false,
    collapse: false,
    theme: "SnapTheme",
    renderer: "thrasos",
    sounds: true,
    trashcan: false,
    oneBasedIndex: false,
    horizontalLayout: false,
    disable: false,
  
    grid: {
      spacing: 26,
      length: 5,
      colour: "#ccc",
      snap: true,
    },
    move: {
      scrollbars: {
        horizontal: true,
        vertical: true,
      },
      drag: true,
      wheel: true,
    },
    zoom: {
      controls: true,
      wheel: true,
      startScale: 1.0,
      maxScale: 3,
      minScale: 0.3,
      scaleSpeed: 1.2,
      pinch: true,
    },
    toolboxPosition: "start",
    scrollbars: true,
  });
  
  const runCode = () => {
    let space = Blockly.serialization.workspaces.save(ws);
    codeDiv.value = JSON.stringify(
      space,
      null,
      2,
    );
    if (!space.blocks) {
      return;
    }
    /* BlockMorph.prototype.mouseClickLeft = function () {
          var top = this.topBlock(),
              receiver = top.scriptTarget(),
              shiftClicked = this.world().currentKey === 16,
              stage;
          if (shiftClicked && !this.isTemplate) {
              return this.selectForEdit().focus(); // enable copy-on-edit
          }
          if (top instanceof PrototypeHatBlockMorph) {
              return; // top.mouseClickLeft();
          }
          if (receiver) {
              stage = receiver.parentThatIsA(StageMorph);
              if (stage) {
                  stage.threads.toggleProcess(top, receiver);
              }
          }
      };*/
    stage.threads.toggleProcess(new BlockMorph(space.blocks.blocks[0]), sprite);
  };
  
  // Load the initial state from storage and run the code.
  load(ws);
  
  
  // Every time the workspace changes state, save the changes to storage.
  ws.addChangeListener((e) => {
    // UI events are things like scrolling, zooming, etc.
    // No need to save after one of these.
    if (e.isUiEvent) return;
    save(ws);
  });
  
  // Whenever the workspace changes meaningfully, run the code again.
  ws.addChangeListener((e) => {
    // Don't run the code when the workspace finishes loading; we're
    // already running it once when the application starts.
    // Don't run the code during drags; we might have invalid state.
    if (
      e.isUiEvent ||
      e.type == Blockly.Events.FINISHED_LOADING ||
      ws.isDragging()
    ) {
      return;
    }
    runCode();
  });
  
  const loop = function () {
    requestAnimationFrame(loop);
    world.doOneCycle();
  };
  window.workspace = ws;
  const world = new WorldMorph(document.getElementById("output"), false);
  window.world = world;
  world.isDevMode = true;
  var stage = new StageMorph();
  world.add(stage);
  stage.color = new Color(150, 150, 230);
  let sprite = new SpriteMorph();
  SpriteMorph.prototype.blocks = SpriteMorph.prototype.primitiveBlocks();
  stage.add(sprite);
  runCode();
  loop();
}

main();