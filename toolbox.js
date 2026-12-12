var toolbox = {
  kind: "categoryToolbox",
  contents: [
    {
      kind: "category",
      name: "Motion",
      categorystyle: "motion_category",
      contents: [
        {
          kind: "block",
          type: "forward",
          inputs: {
            STEPS: {
              shadow: {
                type: "constantNum",
                fields: {
                  NUM: "10",
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "turn",
          inputs: {
            DEGREES: {
              shadow: {
                type: "constantNum",
                fields: {
                  NUM: "15",
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "turnLeft",
          inputs: {
            DEGREES: {
              shadow: {
                type: "constantNum",
                fields: {
                  NUM: "15",
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "doGlide",
          inputs: {
            SPAN: {
              shadow: {
                type: "constantNum",
                fields: {
                  NUM: "1",
                },
              },
            },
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
            },
          },
        },
        {
          kind: "block",
          type: "gotoXY",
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
            },
          },
        },
        {
          kind: "block",
          type: "setHeading",
          inputs: {
            DEGREES: {
              shadow: {
                type: "constantDegrees",
                fields: {
                  NUM: "90",
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "changeXPosition",
          inputs: {
            X: {
              shadow: {
                type: "constantNum",
                fields: {
                  NUM: "0",
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "setXPosition",
          inputs: {
            X: {
              shadow: {
                type: "constantNum",
                fields: {
                  NUM: "0",
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "changeYPosition",
          inputs: {
            Y: {
              shadow: {
                type: "constantNum",
                fields: {
                  NUM: "0",
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "setYPosition",
          inputs: {
            Y: {
              shadow: {
                type: "constantNum",
                fields: {
                  NUM: "0",
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "bounceOffEdge",
        },
        {
          kind: "block",
          type: "getPosition",
        },
        {
          kind: "block",
          type: "xPosition",
        },
        {
          kind: "block",
          type: "yPosition",
        },
        {
          kind: "block",
          type: "direction",
        },
      ],
    },
    {
      kind: "category",
      name: "Looks",
      categorystyle: "looks_category",
      contents: [
        {
          kind: "block",
          type: "bubble",
          inputs: {
            MESSAGE: {
              shadow: {
                type: "constantString",
                fields: {
                  STRING: "Hello!",
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "doThink",
          inputs: {
            MESSAGE: {
              shadow: {
                type: "constantString",
                fields: {
                  STRING: "Hmm...",
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "log",
          inputs: {
            MESSAGE: {
              shadow: {
                type: "constantString",
                fields: {
                  STRING: "Snap!",
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "warn",
          inputs: {
            MESSAGE: {
              shadow: {
                type: "constantString",
                fields: {
                  STRING: "WARNING",
                },
              },
            },
          },
        },
      ],
    },
    {
      kind: "category",
      name: "Sound",
      categorystyle: "sound_category",
      contents: [],
    },
    {
      kind: "category",
      name: "Pen",
      categorystyle: "pen_category",
      contents: [
        {
          kind: "block",
          type: "clear",
        },
        {
          kind: "block",
          type: "down",
        },
        {
          kind: "block",
          type: "up",
        },
        {
          kind: "block",
          type: "setColor",
          inputs: {
            COLOUR: {
              shadow: {
                type: "constantColour",
                fields: {
                  COLOUR: "#911a44",
                },
              },
            },
          },
        },
      ],
    },
    {
      kind: "sep",
    },
    {
      kind: "category",
      name: "Control",
      categorystyle: "control_category",
      contents: [
        {
          kind: "block",
          type: "doWarp",
        },
        {
          kind: "block",
          type: "doWait",
          inputs: {
            SECONDS: {
              shadow: {
                type: "constantNum",
                fields: {
                  NUM: "1",
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "doRepeat",
          inputs: {
            TIMES: {
              shadow: {
                type: "constantNum",
                fields: {
                  NUM: "10",
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "doForever",
        },
        {
          kind: "block",
          type: "doReport",
        },
        {
          kind: "block",
          type: "doRun",
          inputs: {
            ACTION: {
              shadow: {
                type: "reifyScript",
              },
            },
            INPUTS: {
              shadow: {
                type: "constantMultiArg",
                extraState: {
                  itemCount_: "0",
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "fork",
          inputs: {
            ACTION: {
              shadow: {
                type: "reifyScript",
              },
            },
            INPUTS: {
              shadow: {
                type: "constantMultiArg",
                extraState: {
                  itemCount_: "0",
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "evaluate",
          inputs: {
            ACTION: {
              shadow: {
                type: "reifyScript",
              },
            },
            INPUTS: {
              shadow: {
                type: "constantMultiArg",
                extraState: {
                  itemCount_: "0",
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "reportPipe",
          inputs: {
            VALUE: {
              shadow: {
                type: "constantString",
                fields: {
                  STRING: ""
                }
              },
            },
            FUNCTIONS: {
              shadow: {
                type: "constantMultiArg",
                extraState: {
                  itemCount_: "1",
                },
              },
            },
          },
        },
      ],
    },
    {
      kind: "category",
      name: "Sensing",
      categorystyle: "sensing_category",
      contents: [
        {
          kind: "block",
          type: "reportTouchingObject",
        },
        {
          kind: "block",
          type: "reportTouchingColor",
          inputs: {
            COLOUR: {
              shadow: {
                type: "constantColour",
                fields: {
                  COLOUR: "#911a44",
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "reportColorIsTouchingColor",
          inputs: {
            COLOUR: {
              shadow: {
                type: "constantColour",
                fields: {
                  COLOUR: "#911a44",
                },
              },
            },
            ANOTHER: {
              shadow: {
                type: "constantColour",
                fields: {
                  COLOUR: "#ffe600",
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "doAsk",
          inputs: {
            QUESTION: {
              shadow: {
                type: "constantString",
                fields: {
                  STRING: "What's your name?",
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "getLastAnswer",
        },
        {
          kind: "block",
          type: "reportMousePosition",
        },
        {
          kind: "block",
          type: "reportMouseX",
        },
        {
          kind: "block",
          type: "reportMouseY",
        },
        {
          kind: "block",
          type: "reportMouseDown",
        },
      ],
    },
    {
      kind: "category",
      name: "Operators",
      categorystyle: "math_category",
      contents: [
        {
          kind: "block",
          type: "reifyScript",
          inputs: {
            PARAMETERS: {
              shadow: {
                type: "constantMultiArg",
                extraState: {
                  itemCount_: 0,
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "reifyReporter",
          inputs: {
            PARAMETERS: {
              shadow: {
                type: "constantMultiArg",
                extraState: {
                  itemCount_: 0,
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "constantBoolean",
        },
        {
          kind: "block",
          type: "constantNum",
        },
        {
          kind: "block",
          type: "constantString",
        },
        {
          kind: "block",
          type: "constantDropdown",
          extraState: {
            dropdownState: {
              key: "value",
            },
          },
        },
        {
          kind: "block",
          type: "reportVariadicSum",
          inputs: {
            SUM: {
              shadow: {
                type: "constantMultiArg",
                extraState: {
                  itemCount_: "2",
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "reportDifference",
          inputs: {
            A: {
              shadow: {
                type: "constantNum",
                fields: {
                  NUM: "0",
                },
              },
            },
            B: {
              shadow: {
                type: "constantNum",
                fields: {
                  NUM: "0",
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "reportVariadicProduct",
          inputs: {
            PRODUCT: {
              shadow: {
                type: "constantMultiArg",
                extraState: {
                  itemCount_: "2",
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "reportQuotient",
          inputs: {
            A: {
              shadow: {
                type: "constantNum",
                fields: {
                  NUM: "0",
                },
              },
            },
            B: {
              shadow: {
                type: "constantNum",
                fields: {
                  NUM: "0",
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "reportPower",
          inputs: {
            A: {
              shadow: {
                type: "constantNum",
                fields: {
                  NUM: "0",
                },
              },
            },
            B: {
              shadow: {
                type: "constantNum",
                fields: {
                  NUM: "0",
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "reportModulus",
          inputs: {
            A: {
              shadow: {
                type: "constantNum",
                fields: {
                  NUM: "0",
                },
              },
            },
            B: {
              shadow: {
                type: "constantNum",
                fields: {
                  NUM: "0",
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "reportVariadicMin",
          inputs: {
            NUMBERS: {
              shadow: {
                type: "constantMultiArg",
                extraState: {
                  itemCount_: "2",
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "reportVariadicMax",
          inputs: {
            NUMBERS: {
              shadow: {
                type: "constantMultiArg",
                extraState: {
                  itemCount_: "2",
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "reportRound",
          inputs: {
            NUMBER: {
              shadow: {
                type: "constantNum",
                fields: {
                  NUM: "0",
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "reportJoinWords",
          inputs: {
            WORDS: {
              shadow: {
                type: "constantMultiArg",
                extraState: {
                  itemCount_: "2",
                },
              },
            },
          },
        },
      ],
    },
    {
      kind: "category",
      name: "Variables",
      categorystyle: "variables_category",
      custom: "VARIABLE",
    },
    {
      kind: "category",
      name: "Lists",
      categorystyle: "lists_category",
      contents: [
        {
          kind: "block",
          type: "constantMultiArg",
          extraState: {
            itemCount_: "1",
          },
        },
        {
          kind: "block",
          type: "reportNewList",
          inputs: {
            LIST: {
              shadow: {
                type: "constantMultiArg",
                extraState: {
                  itemCount_: "1",
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "reportNumbers",
          inputs: {
            START: {
              shadow: {
                type: "constantNum",
                fields: {
                  NUM: "1",
                },
              },
            },
            END: {
              shadow: {
                type: "constantNum",
                fields: {
                  NUM: "10",
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "reportCONS",
          inputs: {
            CAR: {
              shadow: {
                type: "constantString",
                fields: {
                  STRING: "",
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "reportCDR",
        },
        {
          kind: "block",
          type: "reportListAttribute",
          inputs: {
            ATTRIBUTE: {
              shadow: {
                type: "constantDropdown",
                extraState: {
                  dropdownState: {
                    length: "$_length",
                    rank: "$_rank",
                    dimensions: "$_dimensions",
                    flatten: "$_flatten",
                    columns: "$_columns",
                    uniques: "$_uniques",
                    distribution: "$_distribution",
                    sorted: "$_sorted",
                    shuffled: "$_shuffled",
                    reverse: "$_reverse",
                    text: "$_text",
                    lines: "$_lines",
                    csv: "$_csv",
                    json: "$_json",
                  },
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "reportListIndex",
          inputs: {
            ELEMENT: {
              shadow: {
                type: "constantString",
                fields: {
                  STRING: "",
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "reportListContainsItem",
          inputs: {
            ELEMENT: {
              shadow: {
                type: "constantString",
                fields: {
                  STRING: "",
                },
              },
            },
          },
        },
        {
          kind: "block",
          type: "reportListIsEmpty",
        },
        {
          kind: "block",
          type: "reportMap",
          inputs: {
            RING: {
              shadow: {
                type: "reifyReporter",
                inputs: {
                  PARAMETERS: {
                    shadow: {
                      type: "constantMultiArg",
                      extraState: {
                        itemCount_: 0,
                      },
                    },
                  },
                },
              },
            },
          },
        },
      ],
    },
  ],
};
