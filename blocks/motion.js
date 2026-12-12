
if (!blocks) {
  var blocks = [];
}

blocks = [...blocks, ...[
  
  {
    type: 'constantDegrees',
    message0: '%1',
    args0: [
      {
        type: 'field_angle',
        name: 'DEGREES',
        value: 90,
        mode: Mode.COMPASS
      },
    ],
    output: "Number",
    style: "motion_blocks",
    tooltip: '',
    helpUrl: '',
  },
  {
    type: 'forward',
    message0: 'move %1 steps',
    args0: [
      {
        type: 'input_value',
        name: 'STEPS',
        check: 'Number',
      },
    ],
    previousStatement: null,
    nextStatement: null,
    style: "motion_blocks",
    tooltip: '',
    helpUrl: '',
  },
  {
    type: 'turn',
    message0: 'turn ↻ %1 degrees',
    args0: [
      {
        type: 'input_value',
        name: 'DEGREES',
        check: 'Number',
      },
    ],
    previousStatement: null,
    nextStatement: null,
    style: "motion_blocks",
    tooltip: '',
    helpUrl: '',
  },
  {
    type: 'turnLeft',
    message0: 'turn ↺ %1 degrees',
    args0: [
      {
        type: 'input_value',
        name: 'DEGREES',
        check: 'Number',
      },
    ],
    previousStatement: null,
    nextStatement: null,
    style: "motion_blocks",
    tooltip: '',
    helpUrl: '',
  },
  {
    type: 'doGlide',
    message0: 'glide %1 secs to x: %2 y: %3',
    args0: [
      {
        type: 'input_value',
        name: 'SPAN',
        check: 'Number',
      },
      {
        type: 'input_value',
        name: 'X',
        check: 'Number',
      },
      {
        type: 'input_value',
        name: 'Y',
        check: 'Number',
      },
    ],
    inputsInline: true,
    previousStatement: null,
    nextStatement: null,
    style: "motion_blocks",
    tooltip: '',
    helpUrl: '',
  },
  {
    type: 'gotoXY',
    message0: 'go to x: %1 y: %2',
    args0: [
      {
        type: 'input_value',
        name: 'X',
        check: 'Number',
      },
      {
        type: 'input_value',
        name: 'Y',
        check: 'Number',
      },
    ],
    inputsInline: true,
    previousStatement: null,
    nextStatement: null,
    style: "motion_blocks",
    tooltip: '',
    helpUrl: '',
  },
  {
    type: 'setHeading',
    message0: 'point towards %1',
    args0: [
      {
        type: 'input_value',
        name: 'DEGREES',
        check: 'Number',
      },
    ],
    previousStatement: null,
    nextStatement: null,
    style: "motion_blocks",
    tooltip: '',
    helpUrl: '',
  },
  {
    type: 'changeXPosition',
    message0: 'change x by %1',
    args0: [
      {
        type: 'input_value',
        name: 'X',
        check: 'Number',
      },
    ],
    previousStatement: null,
    nextStatement: null,
    style: "motion_blocks",
    tooltip: '',
    helpUrl: '',
  },
  {
    type: 'setXPosition',
    message0: 'set x by %1',
    args0: [
      {
        type: 'input_value',
        name: 'X',
        check: 'Number',
      },
    ],
    previousStatement: null,
    nextStatement: null,
    style: "motion_blocks",
    tooltip: '',
    helpUrl: '',
  },
  {
    type: 'changeYPosition',
    message0: 'change y by %1',
    args0: [
      {
        type: 'input_value',
        name: 'Y',
        check: 'Number',
      },
    ],
    previousStatement: null,
    nextStatement: null,
    style: "motion_blocks",
    tooltip: '',
    helpUrl: '',
  },
  {
    type: 'setYPosition',
    message0: 'set y by %1',
    args0: [
      {
        type: 'input_value',
        name: 'Y',
        check: 'Number',
      },
    ],
    previousStatement: null,
    nextStatement: null,
    style: "motion_blocks",
    tooltip: '',
    helpUrl: '',
  },
  {
    type: 'bounceOffEdge',
    message0: 'if on edge, bounce',
    args0: [
    ],
    previousStatement: null,
    nextStatement: null,
    style: "motion_blocks",
    tooltip: '',
    helpUrl: '',
  },
  {
    type: 'getPosition',
    message0: 'position',
    args0: [
    ],
    output: "List",
    style: "motion_blocks",
    tooltip: '',
    helpUrl: '',
  },
  {
    type: 'xPosition',
    message0: 'x position',
    args0: [
    ],
    output: "Number",
    style: "motion_blocks",
    tooltip: '',
    helpUrl: '',
  },
  {
    type: 'yPosition',
    message0: 'y position',
    args0: [
    ],
    output: "Number",
    style: "motion_blocks",
    tooltip: '',
    helpUrl: '',
  },
  {
    type: 'direction',
    message0: 'direction',
    args0: [
    ],
    output: "Number",
    style: "motion_blocks",
    tooltip: '',
    helpUrl: '',
  },
]];



