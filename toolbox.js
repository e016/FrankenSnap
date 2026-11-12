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
          inputs: {
            STEPS: {
              shadow: {
                type: "constantNum",
                fields: {
                  NUM: "10",
                },
              },
            }
          }
        },
        {
          kind: 'block',
          type: 'turn',
          inputs: {
            DEGREES: {
              shadow: {
                type: "constantNum",
                fields: {
                  NUM: "15",
                },
              },
            }
          }
        },
        {
          kind: 'block',
          type: 'turnLeft',
          inputs: {
            DEGREES: {
              shadow: {
                type: "constantNum",
                fields: {
                  NUM: "15",
                },
              },
            }
          }
        },
        {
          kind: 'block',
          type: 'gotoXY',
          inputs: {
            X: {
              shadow: {
                type: "constantNum",
                fields: {
                  NUM: "0",
                },
              },
            },
            Y: {
              shadow: {
                type: "constantNum",
                fields: {
                  NUM: "0",
                },
              },
            }
          }
        },
        {
          kind: 'block',
          type: 'setHeading',
          inputs: {
            DEGREES: {
              shadow: {
                type: "constantDegrees",
                fields: {
                  NUM: "90",
                },
              },
            }
          }
        },
        {
          kind: 'block',
          type: 'constantNum',
        },
      ],
    },
    {
      kind: 'category',
      name: 'Looks',
      categorystyle: 'looks_category',
      contents: [
        {
          kind: 'block',
          type: 'bubble',
          inputs: {
            MESSAGE: {
              shadow: {
                type: "constantString",
                fields: {
                  STRING: "Hello!"
                }
              }
            }
          }
        },
        {
          kind: 'block',
          type: 'doThink',
          inputs: {
            MESSAGE: {
              shadow: {
                type: "constantString",
                fields: {
                  STRING: "Hmm..."
                }
              }
            }
          }
        },
      ],
    },
    {
      kind: 'category',
      name: 'Sound',
      categorystyle: 'sound_category',
      contents: [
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
        {
          kind: 'block',
          type: 'setColor',
          inputs: {
            COLOUR: {
              shadow: {
                type: "constantColour",
                fields: {
                  COLOUR: "#911a44"
                }
              }
            }
          }
        },
      ],
    },
    {
      kind: 'sep',
    },
    {
      kind: 'category',
      name: 'Control',
      categorystyle: 'control_category',
      contents: [
        {
          kind: 'block',
          type: 'doWarp'
        },
        {
          kind: 'block',
          type: 'doWait',
          inputs: {
            SECONDS: {
              shadow: {
                type: "constantNum",
                fields: {
                  NUM: "1"
                }
              }
            }
          }
        },
        {
          kind: 'block',
          type: 'doRepeat',
          inputs: {
            TIMES: {
              shadow: {
                type: "constantNum",
                fields: {
                  NUM: "10"
                }
              }
            }
          }
        },
      ],
    },
    {
      kind: 'category',
      name: 'Operators',
      categorystyle: 'math_category',
      contents: [
        {
          kind: 'block',
          type: 'constantBoolean',
        },
      ],
    },
  ],
};
