var MULTI_ARG_MUTATOR = {
  saveExtraState: function () {
    return {
      itemCount_: this.itemCount_,
    };
  },
  loadExtraState: function (state) {
    this.itemCount_ = state["itemCount_"];
    this.updateShape_();
  },
  updateShape_: function () {
    for (let i = 1; i < this.itemCount_; i++) {
      if (!this.getInput("ADD" + i)) {
        this.appendValueInput("ADD" + i).setAriaLabelProvider(
          () => "value " + (i + 1),
        );
      }
    }
    for (let i = this.itemCount_; this.getInput("ADD" + i); i++) {
      this.removeInput("ADD" + i);
    }
  },
  addConnection: function () {
    this.itemCount_++;
    this.updateShape_();
  },
  removeConnection: function () {
    if (this.itemCount_ > 1) {
      this.itemCount_--;
      this.updateShape_();
    }
  },
  // These are the decompose and compose functions for the lists_create_with block.
  decompose: function (workspace) {
    var topBlock = workspace.newBlock("_lists_create_with");
    topBlock.initSvg();

    // Then we add one sub-block for each item in the list.
    var connection = topBlock.getInput("STACK").connection;
    for (var i = 0; i < this.itemCount_; i++) {
      var itemBlock = workspace.newBlock("_lists_create_with_item");
      itemBlock.initSvg();
      connection.connect(itemBlock.previousConnection);
      connection = itemBlock.nextConnection;
    };

    workspace.options.toolbox = {
  kind: 'categoryToolbox',
  contents: [
    {
      kind: 'category',
      name: 'Motion',
      categorystyle: 'motion_category',
      contents: [
        {
          kind: 'block',
          type: 'forward',
          inputs: {
            STEPS: {
              shadow: {
                type: "constantNum",
                fields: {
                  NUM: "10",
                },
              },
            }
          }
        },
      ]
    }
  ]};

    // And finally we have to return the top-block.
    return topBlock;
  },

  compose: function (topBlock) {
    // First we get the first sub-block (which represents an input on our main block).
    var itemBlock = topBlock.getInputTargetBlock("STACK");

    // Then we collect up all of the connections of on our main block that are
    // referenced by our sub-blocks.
    // This relates to the saveConnections hook (explained below).
    var connections = [];
    while (itemBlock && !itemBlock.isInsertionMarker()) {
      // Ignore insertion markers!
      connections.push(itemBlock.valueConnection_);
      itemBlock =
        itemBlock.nextConnection && itemBlock.nextConnection.targetBlock();
    }

    // Then we disconnect any children where the sub-block associated with that
    // child has been deleted/removed from the stack.
    for (var i = 0; i < this.itemCount_; i++) {
      var connection = this.getInput("ADD" + i).connection.targetConnection;
      if (connection && connections.indexOf(connection) == -1) {
        connection.disconnect();
      }
    }

    // Then we update the shape of our block (removing or adding inputs as necessary).
    // `this` refers to the main block.
    this.itemCount_ = connections.length;
    this.updateShape_();

    // And finally we reconnect any child blocks.
    for (var i = 0; i < this.itemCount_; i++) {
      if (connections[i]) {
        connections[i].reconnect(this, "ADD" + i);
      }
    }
  },
  saveConnections: function(topBlock) {
    // First we get the first sub-block (which represents an input on our main block).
    var itemBlock = topBlock.getInputTargetBlock('STACK');

    // Then we go through and assign references to connections on our main block
    // (input.connection.targetConnection) to properties on our sub blocks
    // (itemBlock.valueConnection_).
    var i = 0;
    while (itemBlock) {
      // `this` refers to the main block (which is being "mutated").
      var input = this.getInput('ADD' + i);
      // This is the important line of this function!
      itemBlock.valueConnection_ = input && input.connection.targetConnection;
      i++;
      itemBlock = itemBlock.nextConnection &&
          itemBlock.nextConnection.targetBlock();
    }
  },
};
