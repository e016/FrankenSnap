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
      message0: "%1",
      args0: [
        {
          type: "input_statement",
          name: "SCRIPT",
        },
      ],
      output: "Context",
      style: "other_blocks",
      inputsInline: true,
      multiArg: "lists_mutator",
      IS_RING: true,
    },
    {
      type: "reifyReporter",
      tooltip: "",
      helpUrl: "",
      message0: "%1",
      args0: [
        {
          type: "input_value",
          name: "REPORTER",
        },
      ],
      output: "Context",
      style: "other_blocks",
      inputsInline: true,
      multiArg: "lists_mutator",
      IS_RING: true,
    },
    {
      type: "reifyPredicate",
      tooltip: "",
      helpUrl: "",
      message0: "%1",
      args0: [
        {
          type: "input_value",
          name: "PREDICATE",
          check: "Boolean",
        },
      ],
      output: "Context",
      style: "other_blocks",
      inputsInline: true,
      multiArg: "lists_mutator",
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
          type: "field_number",
          name: "NUM",
        },
      ],
      output: "Number",
      style: "constant_blocks",
      tooltip: "",
      helpUrl: "",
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
      type: "reportSum",
      tooltip: "",
      helpUrl: "",
      message0: "sum of",
      args0: [],
      output: "Number",
      style: "math_blocks",
      inputsInline: true,
      multiArg: "lists_mutator",
      multiArgData: {
        separator: "+"
      }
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
          check: "Number",
        },
        {
          type: "input_value",
          name: "B",
          check: "Number",
        },
      ],
      output: "Number",
      style: "math_blocks",
      inputsInline: true,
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
