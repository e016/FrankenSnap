
if (!blocks) {
  var blocks = [];
}

blocks = [...blocks, ...[
  {
    type: 'constantMultiArg',
    message0: 'list',
    args0: [
    ],
    output: ["None", "List"],
    style: "constant_blocks",
    tooltip: '',
    helpUrl: '',
    inputsInline: true,
  },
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
    style: "other_blocks",
    tooltip: '',
    helpUrl: '',
  },
  {
    type: '_lists_create_with_item',
    message0: 'item',
    args0: [
    ],
    previousStatement: null,
    nextStatement: null,
    style: "other_blocks",
    tooltip: '',
    helpUrl: '',
  },
  {
    type: 'reportNewList',
    message0: 'list %1',
    args0: [
      {
        type: "input_value",
        name: "LIST",
        check: "None",
      }
    ],
    output: "List",
    style: "lists_blocks",
    tooltip: '',
    helpUrl: '',
    inputsInline: true,
    
  },
  {
    type: 'reportNumbers',
    message0: 'numbers from %1 to %2',
    args0: [
      {
        type: 'input_value',
        name: 'START',
        check: "Number",
      },
      {
        type: 'input_value',
        name: 'END',
        check: "Number",
      },
    ],
    output: "List",
    style: "lists_blocks",
    tooltip: '',
    helpUrl: '',
    inputsInline: true,
  },
  {
    type: 'reportCONS',
    message0: '%1 in front of %2',
    args0: [
      {
        type: 'input_value',
        name: 'CAR',
      },
      {
        type: 'input_value',
        name: 'CDR',
        check: "List",
      },
    ],
    output: "List",
    style: "lists_blocks",
    tooltip: '',
    helpUrl: '',
    inputsInline: true,
  },
  {
    type: 'reportCDR',
    message0: 'all but first of %1',
    args0: [
      {
        type: 'input_value',
        name: 'LIST',
        check: "List",
      },
    ],
    output: "List",
    style: "lists_blocks",
    tooltip: '',
    helpUrl: '',
    inputsInline: true,
  },
  {
    type: 'reportListAttribute',
    message0: '%1 of %2',
    args0: [
      {
        type: 'input_value',
        name: 'ATTRIBUTE',
        check: "None",
      },
      {
        type: 'input_value',
        name: 'LIST',
        check: "List",
      },
    ],
    output: ["List", "String", "Number"],
    style: "lists_blocks",
    tooltip: '',
    helpUrl: '',
    inputsInline: true,
  },
]];
