export const creatorsPageType = {
  name: "creatorsPage",
  title: "For Creators Page Content",
  type: "document",
  fields: [
    {
      name: "heroHeadingWhite",
      title: "Hero Heading (White text)",
      type: "string",
      initialValue: "YOU ARE NOT",
    },
    {
      name: "heroHeadingYellow",
      title: "Hero Heading (Yellow text)",
      type: "string",
      initialValue: "TOO SMALL.",
    },
    {
      name: "heroSubtitle",
      title: "Hero Subtitle",
      type: "text",
      rows: 3,
      initialValue:
        "Nano does not care how many followers you have. We care how you move people. Get chosen for your craft, get real brand work, get paid.",
    },
    {
      name: "clanHeading",
      title: "The Clan Heading",
      type: "string",
      initialValue: "PULL UP. YOUR PEOPLE ARE HERE.",
    },
    {
      name: "clanSubtitle",
      title: "The Clan Subtitle",
      type: "text",
      rows: 2,
      initialValue:
        "Somebody in here has fought the same bad lighting and second-guessed the same caption. Ask them anything.",
    },
    {
      name: "closingSubtitle",
      title: "Closing CTA Subtitle",
      type: "string",
      initialValue:
        "Create your account now. The next brief could have your name on it.",
    },
    {
      name: "fees",
      title: "Payout Ladder (G1 to G5)",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "grade", title: "Grade (1-5)", type: "number" },
            { name: "fee", title: "Payout Fee", type: "string" },
            { name: "tone", title: "Tone", type: "string", options: { list: ["default", "accent"] } },
          ],
        },
      ],
    },
  ],
};
