
if (!blocks) {
  var blocks = [];
}

blocks = [...blocks, ...[
  {
    type: '_lists_create_with',
    message0: 'list %1',
    args0: [
      {
        type: 'input_value',
        name: 'ADD0',
      }
    ],
    output: "List",
    style: "lists_blocks",
    tooltip: '',
    helpUrl: '',
    mutator: 'list_mutator',
  },
  {
    type: 'reportNewList',
    message0: 'list %1',
    args0: [
      {
        type: 'input_value',
        name: 'ADD0',
      }
    ],
    output: "List",
    style: "lists_blocks",
    tooltip: '',
    helpUrl: '',
    mutator: 'list_mutator',
  },
]];
