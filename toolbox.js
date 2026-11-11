/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

/*
This toolbox contains nearly every single built-in block that Blockly offers,
in addition to the custom block 'add_text' this sample app adds.
You probably don't need every single block, and should consider either rewriting
your toolbox from scratch, or carefully choosing whether you need each block
listed here.
*/

var toolbox = {
  kind: 'categoryToolbox',
  contents: [
    {
      kind: 'category',
      name: 'Motion',
      categorystyle: 'motion_category',
      contents: [
        {
          kind: 'block',
          type: 'motion_move_steps',
        },
        {
          kind: 'block',
          type: 'motion_goto_xy',
        },
        {
          kind: 'block',
          type: 'motion_point_direction',
        },
        {
          kind: 'block',
          type: 'math_number',
        },
      ],
    },
  ],
};
