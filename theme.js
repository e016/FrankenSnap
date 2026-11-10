Blockly.Theme.defineTheme("SnapTheme", {
  base: Blockly.Themes.Modern,

  categoryStyles: {
    sensors_category: {
      colour: "#15d8ff",
    },
    events_category: {
      colour: "#f5c400", //"#dd9f42",
    },
    control_category: {
      colour: "#ffab19",
    },
    motor_category: {
      colour: "#0090f5",
    },
    movement_category: {
      colour: "#fb59ce",
    },
    sensors_category: {
      colour: "#1dccf0",
    },
    data_category: {
      colour: "#ff693c",
    },
    advanced_category: {
      colour: "#581de2",
    },
    brick_category: {
      colour: "#935df5",
    },
    variable_category: {
      colour: "#52a529",
    },
  },
  blockStyles: {
    control_blocks: {
      colourPrimary: "#ffab19",
    },

    brick_blocks: {
      colourPrimary: "#935df5",
    },
    events_blocks: {
      colourPrimary: "#f5c400", //#dd9f42",
    },
    motor_blocks: {
      colourPrimary: "#0090f5",
    },
    sensors_blocks: {
      colourPrimary: "#1dccf0",
    },
    movement_blocks: {
      colourPrimary: "#fb59ce",
      colourSecondary: "#a9007a",
      colourTertiary: "#a9007a",
    },
    data_blocks: {
      colourPrimary: "#ff693c",
    },
    advanced_blocks: {
      colourPrimary: "#581de2",
    },
    variable_blocks: {
      colourPrimary: "#52a529",
    },
    logic_blocks: {
      colourPrimary: "#cc7a33",
    },
  },
  fontStyle: {
    fontFamily: "monospace",
    fontSize: 14,
    weight: "normal",
  },
  startHats: true,
})