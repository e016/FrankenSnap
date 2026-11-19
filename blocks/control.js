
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
    message0: 'run %1',
    args0: [
      {
        type: 'input_value',
        name: 'ACTION',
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
    message0: 'launch %1',
    args0: [
      {
        type: 'input_value',
        name: 'ACTION',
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
    message0: 'call %1',
    args0: [
      {
        type: 'input_value',
        name: 'ACTION',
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
    type: 'frankenSnapLogo1',
    message0: 'Franken %1',
    args0: [
      {
        type: 'input_value',
        name: 'SNAP',
      },
    ],
    previousStatement: null,
    style: "motion_blocks",
    tooltip: '',
    helpUrl: '',
  },
  {
    type: 'frankenSnapLogo2',
    message0: 'Snap!',
    args0: [
    ],
    output: null,
    nextStatement: null,
    style: "control_blocks",
    tooltip: '',
    helpUrl: '',
  },
]];



