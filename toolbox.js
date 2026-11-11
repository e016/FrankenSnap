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
          type: 'forward',
        },
        {
          kind: 'block',
          type: 'gotoXY',
        },
        {
          kind: 'block',
          type: 'setHeading',
        },
        {
          kind: 'block',
          type: 'constantNum',
        },
      ],
    },
    {
      kind: 'category',
      name: 'Pen',
      categorystyle: 'pen_category',
      contents: [
        {
          kind: 'block',
          type: 'clear',
        },
        {
          kind: 'block',
          type: 'down',
        },
        {
          kind: 'block',
          type: 'up',
        },
      ],
    },
  ],
};
