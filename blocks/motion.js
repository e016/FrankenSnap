/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */
if (!blocks) {
  var blocks = [];
}
blocks = [...blocks, ...[
  {
    type: 'motion_move_steps',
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
    type: 'motion_goto_xy',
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
    previousStatement: null,
    nextStatement: null,
    style: "motion_blocks",
    tooltip: '',
    helpUrl: '',
  },
  {
    type: 'motion_point_direction',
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
]];



