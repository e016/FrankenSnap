
if (!blocks) {
  var blocks = [];
}

blocks = [...blocks, ...[
  {
    type: 'constantString',
    message0: '%1',
    args0: [
      {
        type: 'field_input',
        name: 'STRING',
        text: '',
        spellcheck: false,
      },
    ],
    output: "String",
    style: "looks_blocks",
    tooltip: '',
    helpUrl: '',
  },
  {
    type: 'bubble',
    message0: 'say %1',
    args0: [
      {
        type: 'input_value',
        name: 'MESSAGE',
        check: 'String',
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
        check: 'String',
      },
    ],
    previousStatement: null,
    nextStatement: null,
    style: "looks_blocks",
    tooltip: '',
    helpUrl: '',
  },
]];



