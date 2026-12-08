
if (!blocks) {
  var blocks = [];
}

blocks = [...blocks, ...[
  {
    type: 'reportTouchingObject',
    message0: 'touching %1 ?',
    args0: [
      {
        type: "input_value",
        name: "OBJECT",
        check: ["Object", "None"]
      }
    ],
    output: "Boolean",
    style: "sensing_blocks",
    tooltip: '',
    helpUrl: '',
  },
  {
    type: 'reportTouchingColor',
    message0: 'touching color %1 ?',
    args0: [
      {
        type: "input_value",
        name: "COLOUR",
        check: "Colour"
      }
    ],
    output: "Boolean",
    style: "sensing_blocks",
    tooltip: '',
    helpUrl: '',
  },
  {
    type: 'reportColorIsTouchingColor',
    message0: 'color %1 is touching %2 ?',
    args0: [
      {
        type: "input_value",
        name: "COLOUR",
        check: "Colour"
      },
      {
        type: "input_value",
        name: "ANOTHER",
        check: "Colour"
      }
    ],
    output: "Boolean",
    style: "sensing_blocks",
    tooltip: '',
    helpUrl: '',
  },
  {
    type: 'doAsk',
    message0: 'ask %1 and wait',
    args0: [
      {
        type: "input_value",
        name: "QUESTION",
        check: ["List", "String", "Number"]
      },
    ],
    inputsInline: true,
    nextStatement: null,
    previousStatement: null,
    style: "sensing_blocks",
    tooltip: '',
    helpUrl: '',
  },
  {
    type: 'getLastAnswer',
    message0: 'answer',
    args0: [
    ],
    output: ["List", "String", "Number"],
    style: "sensing_blocks",
    tooltip: '',
    helpUrl: '',
  },
  {
    type: 'reportMousePosition',
    message0: 'mouse position',
    args0: [
    ],
    output: "List",
    style: "sensing_blocks",
    tooltip: '',
    helpUrl: '',
  },
  {
    type: 'reportMouseX',
    message0: 'mouse x',
    args0: [
    ],
    output: "Number",
    style: "sensing_blocks",
    tooltip: '',
    helpUrl: '',
  },
  {
    type: 'reportMouseY',
    message0: 'mouse y',
    args0: [
    ],
    output: "Number",
    style: "sensing_blocks",
    tooltip: '',
    helpUrl: '',
  },
  {
    type: 'reportMouseDown',
    message0: 'mouse down?',
    args0: [
    ],
    output: "Boolean",
    style: "sensing_blocks",
    tooltip: '',
    helpUrl: '',
  },
]];



