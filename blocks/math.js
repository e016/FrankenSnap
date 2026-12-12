if (!blocks) {
  var blocks = [];
}

blocks = [
  ...blocks,
  ...[
    {
      type: "reifyScript",
      tooltip: "",
      helpUrl: "",
      message0: "%1 %2",
      args0: [
        {
          type: "input_statement",
          name: "SCRIPT",
        },
        {
          type: "input_value",
          name: "PARAMETERS",
        },
      ],
      output: "Context",
      style: "other_blocks",
      inputsInline: true,
      IS_RING: true,
    },
    {
      type: "reifyReporter",
      tooltip: "",
      helpUrl: "",
      message0: "%1 %2",
      args0: [
        {
          type: "input_value",
          name: "REPORTER",
        },
        {
          type: "input_value",
          name: "PARAMETERS",
        },
      ],
      output: "Context",
      style: "other_blocks",
      inputsInline: true,
      IS_RING: true,
    },
    {
      type: "reifyPredicate",
      tooltip: "",
      helpUrl: "",
      message0: "%1 %2",
      args0: [
        {
          type: "input_value",
          name: "PREDICATE",
          check: "Boolean",
        },
        {
          type: "input_value",
          name: "PARAMETERS",
        },
      ],
      output: "Context",
      style: "other_blocks",
      inputsInline: true,
      IS_RING: true,
    },
    {
      type: "constantString",
      message0: "%1",
      args0: [
        {
          type: "field_input",
          name: "STRING",
          text: "",
          spellcheck: false,
        },
      ],
      output: "String",
      style: "constant_blocks",
      tooltip: "",
      helpUrl: "",
    },
    {
      type: "constantNum",
      message0: "%1",
      args0: [
        {
          type: "field_input",
          name: "NUM",
          text: "0",
          spellcheck: false,
        },
      ],
      output: "Number",
      style: "constant_blocks",
      tooltip: "",
      helpUrl: "",
      extensions: ['number_field_validation'],
    },
    {
      type: "constantBoolean",
      tooltip: "",
      helpUrl: "",
      message0: "%1 %2",
      args0: [
        {
          type: "field_dropdown",
          name: "NAME",
          options: [
            ["true", "true"],
            ["false", "false"],
          ],
        },
        {
          type: "input_dummy",
          name: "NAME",
        },
      ],
      output: "Boolean",
      style: "constant_blocks",
      inputsInline: true,
    },
    {
      type: "constantDropdown",
      tooltip: "",
      helpUrl: "",
      message0: "",
      args0: [
      ],
      output: "None",
      style: "constant_blocks",
      inputsInline: true,
      mutator: "dropdown_mutator"
    },
    {
      type: "reportVariadicSum",
      tooltip: "",
      helpUrl: "",
      message0: "sum of %1",
      args0: [
        {
          type: "input_value",
          name: "SUM",
          check: ["List", "None"],
        },
      ],
      output: ["List", "Number"],
      style: "math_blocks",
      inputsInline: true,
    },
    {
      type: "reportDifference",
      tooltip: "",
      helpUrl: "",
      message0: "%1 - %2",
      args0: [
        {
          type: "input_value",
          name: "A",
          check: ["List", "Number"],
        },
        {
          type: "input_value",
          name: "B",
          check: ["List", "Number"],
        },
      ],
      output: ["List", "Number"],
      style: "math_blocks",
      inputsInline: true,
    },
    {
      type: "reportVariadicProduct",
      tooltip: "",
      helpUrl: "",
      message0: "product of %1",
      args0: [
        {
          type: "input_value",
          name: "PRODUCT",
          check: ["List", "None"],
        },
      ],
      output: ["List", "Number"],
      style: "math_blocks",
      inputsInline: true,
    },
    {
      type: "reportQuotient",
      tooltip: "",
      helpUrl: "",
      message0: "%1 / %2",
      args0: [
        {
          type: "input_value",
          name: "A",
          check: ["List", "Number"],
        },
        {
          type: "input_value",
          name: "B",
          check: ["List", "Number"],
        },
      ],
      output: ["List", "Number"],
      style: "math_blocks",
      inputsInline: true,
    },
    {
      type: "reportPower",
      tooltip: "",
      helpUrl: "",
      message0: "%1 ^ %2",
      args0: [
        {
          type: "input_value",
          name: "A",
          check: ["List", "Number"],
        },
        {
          type: "input_value",
          name: "B",
          check: ["List", "Number"],
        },
      ],
      output: ["List", "Number"],
      style: "math_blocks",
      inputsInline: true,
    },
    {
      type: "reportModulus",
      tooltip: "",
      helpUrl: "",
      message0: "%1 mod %2",
      args0: [
        {
          type: "input_value",
          name: "A",
          check: ["List", "Number"],
        },
        {
          type: "input_value",
          name: "B",
          check: ["List", "Number"],
        },
      ],
      output: ["List", "Number"],
      style: "math_blocks",
      inputsInline: true,
    },
    {
      type: "reportVariadicMin",
      tooltip: "",
      helpUrl: "",
      message0: "min of %1",
      args0: [
        {
          type: "input_value",
          name: "NUMBERS",
          check: ["List", "None"],
        },
      ],
      output: ["List", "Number"],
      style: "math_blocks",
      inputsInline: true,
    },
    {
      type: "reportVariadicMax",
      tooltip: "",
      helpUrl: "",
      message0: "max of %1",
      args0: [
        {
          type: "input_value",
          name: "NUMBERS",
          check: ["List", "None"],
        },
      ],
      output: ["List", "Number"],
      style: "math_blocks",
      inputsInline: true,
    },
    {
      type: "reportRound",
      tooltip: "",
      helpUrl: "",
      message0: "round %1",
      args0: [
        {
          type: "input_value",
          name: "NUMBER",
          check: ["List", "Number"],
        },
      ],
      output: ["List", "Number"],
      style: "math_blocks",
    },
    {
      type: "reportJoinWords",
      tooltip: "",
      helpUrl: "",
      message0: "join %1",
      args0: [
        {
          type: "input_value",
          name: "WORDS",
          check: "List"
        }
      ],
      output: "String",
      style: "math_blocks",
      inputsInline: true,
    },
  ],
];
