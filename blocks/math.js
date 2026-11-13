if (!blocks) {
  var blocks = [];
}

blocks = [
  ...blocks,
  ...[
    {
      type: 'constantString',
      message0: '%1',
      args0: [
        {
          type: 'field_input',
          name: 'STRING',
          text: '',
          spellcheck: false,
        },
      ],
      output: "String",
      style: "looks_blocks",
      tooltip: '',
      helpUrl: '',
    },
    {
      type: 'constantNum',
      message0: '%1',
      args0: [
        {
          type: 'field_number',
          name: 'NUM',
        },
      ],
      output: "Number",
      style: "math_blocks",
      tooltip: '',
      helpUrl: '',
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
      style: "math_blocks",
      inputsInline: true,
    },
  ],
];
