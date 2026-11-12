
if (!blocks) {
  var blocks = [];
}

blocks = [...blocks, ...[
  {
    type: '_lists_create_with',
    message0: 'new list %1 %2',
    args0: [
      {
        type: 'input_dummy',
        name: 'DUMMY',
      },
      {
        type: 'input_statement',
        name: 'STACK',
      },
    ],
    style: "lists_blocks",
    tooltip: '',
    helpUrl: '',
  },
  {
    type: '_lists_create_with_item',
    message0: 'new item',
    args0: [
    ],
    previousStatement: null,
    nextStatement: null,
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
