
if (!blocks) {
  var blocks = [];
}

blocks = [...blocks, ...[
  {
    type: 'bubble',
    message0: 'say %1',
    args0: [
      {
        type: 'input_value',
        name: 'MESSAGE',
      },
    ],
    previousStatement: null,
    nextStatement: null,
    style: "looks_blocks",
    tooltip: '',
    helpUrl: '',
  },
  {
    type: 'doThink',
    message0: 'think %1',
    args0: [
      {
        type: 'input_value',
        name: 'MESSAGE',
      },
    ],
    previousStatement: null,
    nextStatement: null,
    style: "looks_blocks",
    tooltip: '',
    helpUrl: '',
  },
  {
    type: 'log',
    message0: 'log %1',
    args0: [
      {
        type: 'input_value',
        name: 'MESSAGE',
      },
    ],
    previousStatement: null,
    nextStatement: null,
    style: "looks_blocks",
    tooltip: '',
    helpUrl: '',
  },
  {
    type: 'warn',
    message0: 'warn %1',
    args0: [
      {
        type: 'input_value',
        name: 'MESSAGE',
      },
    ],
    previousStatement: null,
    nextStatement: null,
    style: "looks_blocks",
    tooltip: '',
    helpUrl: '',
  },
]];



