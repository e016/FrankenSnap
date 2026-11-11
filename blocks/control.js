
if (!blocks) {
  var blocks = [];
}

blocks = [...blocks, ...[
  {
    type: 'doRepeat',
    message0: 'repeat %1 %2',
    args0: [
      {
        type: 'input_value',
        name: 'TIMES',
        check: 'Number',
      },
      {
        type: 'input_statement',
        name: 'ACTION',
      },
    ],
    previousStatement: null,
    nextStatement: null,
    style: "control_blocks",
    tooltip: '',
    helpUrl: '',
  },
]];



