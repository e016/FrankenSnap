
if (!blocks) {
  var blocks = [];
}

blocks = [...blocks, ...[
  {
    type: 'constantColour',
    message0: '%1',
    args0: [
      {
        type: 'field_colour',
        name: 'COLOUR',
        default: "#911a44"
      },
    ],
    output: "Colour",
    style: "pen_blocks",
    tooltip: '',
    helpUrl: '',
  },
  {
    type: 'clear',
    message0: 'clear',
    args0: [
    ],
    previousStatement: null,
    nextStatement: null,
    style: "pen_blocks",
    tooltip: '',
    helpUrl: '',
  },
  {
    type: 'up',
    message0: 'pen up',
    args0: [
    ],
    previousStatement: null,
    nextStatement: null,
    style: "pen_blocks",
    tooltip: '',
    helpUrl: '',
  },
  {
    type: 'down',
    message0: 'pen down',
    args0: [],
    previousStatement: null,
    nextStatement: null,
    style: "pen_blocks",
    tooltip: '',
    helpUrl: '',
  },
  {
    type: 'setColor',
    message0: 'set pen color to %1',
    args0: [
      {
        type: 'input_value',
        name: 'COLOUR',
        check: 'Colour',
      },
    ],
    previousStatement: null,
    nextStatement: null,
    style: "pen_blocks",
    tooltip: '',
    helpUrl: '',
  }
]];



