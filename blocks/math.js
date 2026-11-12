if (!blocks) {
  var blocks = [];
}

blocks = [
  ...blocks,
  ...[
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
