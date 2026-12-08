
if (!blocks) {
  var blocks = [];
}

blocks = [...blocks, ...[
  {
    type: 'doWarp',
    message0: 'warp %1 %2',
    args0: [
      {
        type: 'input_dummy',
        name: 'DUMMY',
      },
      {
        type: 'input_statement',
        name: 'ACTION',
      },
    ],
    previousStatement: null,
    nextStatement: null,
    style: "other_blocks",
    tooltip: '',
    helpUrl: '',
  },
  {
    type: 'doWait',
    message0: 'wait %1 seconds',
    args0: [
      {
        type: 'input_value',
        name: 'SECONDS',
        check: 'Number',
      },
    ],
    previousStatement: null,
    nextStatement: null,
    style: "control_blocks",
    tooltip: '',
    helpUrl: '',
  },
  {
    type: 'doForever',
    message0: 'forever %1 %2',
    args0: [
      {
        type: 'input_dummy',
        name: 'DUMMY',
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
  {
    type: 'doReport',
    message0: 'report %1',
    args0: [
      {
        type: 'input_value',
        name: 'VALUE',
      },
    ],
    previousStatement: null,
    style: "control_blocks",
    tooltip: '',
    helpUrl: '',
  },
  {
    type: 'doRun',
    message0: 'run %1 %2',
    args0: [
      {
        type: 'input_value',
        name: 'ACTION',
        check: "Context",
      },
      {
        type: 'input_value',
        name: 'INPUTS',
      },
    ],
    previousStatement: null,
    nextStatement: null,
    style: "control_blocks",
    tooltip: '',
    helpUrl: '',
    inputsInline: true,
    multiArg: 'list_mutator',
  },
  {
    type: 'fork',
    message0: 'launch %1 %2',
    args0: [
      {
        type: 'input_value',
        name: 'ACTION',
        check: "Context",
      },
      {
        type: 'input_value',
        name: 'INPUTS',
      },
    ],
    previousStatement: null,
    nextStatement: null,
    style: "control_blocks",
    tooltip: '',
    helpUrl: '',
    inputsInline: true,
    multiArg: 'list_mutator',
  },
  {
    type: 'evaluate',
    message0: 'call %1 %2',
    args0: [
      {
        type: 'input_value',
        name: 'ACTION',
        check: "Context",
      },
      {
        type: 'input_value',
        name: 'INPUTS',
      },
    ],
    output: null,
    style: "control_blocks",
    tooltip: '',
    helpUrl: '',
    inputsInline: true,
    multiArg: 'list_mutator',
  },
  {
    type: 'reportPipe',
    message0: 'pipe %1 → %2',
    args0: [
      {
        type: 'input_value',
        name: 'VALUE',
      },
      {
        type: 'input_value',
        name: 'FUNCTIONS',
        check: ["List", "None"]
      },
    ],
    output: null,
    style: "control_blocks",
    tooltip: '',
    helpUrl: '',
    inputsInline: true,
  },
]];



