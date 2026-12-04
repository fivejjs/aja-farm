/* =========================================================================
   AJA Farm — the farm's numbers and who narrates what.

   This is the ONLY place these numbers live. Every total on the page is
   computed from the quantity and unit price here; nothing is typed twice.
   Edit a number, reload, and every subtotal, total and profit follows.

   "repeat: false" means the item is bought once, at the start (2026).
   Leaving "repeat" out means it comes back every year.
   ========================================================================= */

window.AJA = {

  years: [2026, 2027, 2028, 2029],

  /* ---------------------------------------------------------------------
     Who narrates which part of the farm.
     The students decided: bow = Alison, hat = Josie, leaf = Amilia.
     Change a value here and the matching mascot changes everywhere it
     appears — the sections themselves keep their owner.
     --------------------------------------------------------------------- */
  mascots: {
    alison: "narr-bow",
    josie: "narr-hat",
    amilia: "narr-leaf"
  },

  mascotAlt: {
    "narr-bow": "A barley-grain mascot wearing a pink bow",
    "narr-hat": "A barley-grain mascot wearing a straw hat",
    "narr-leaf": "A barley-grain mascot holding one hand to its cheek"
  },

  /* ---------------------------------------------------------------------
     Money going out.
     quantity × unit = amount, for every year the item applies to.
     --------------------------------------------------------------------- */
  outgoings: [

    { name: "Site preparation", items: [
      { name: "Barley seed",           quantity: 12000000, unit: 0.03 },
      { name: "Fertiliser",            quantity: 400,      unit: 5 },
      { name: "Forestry mulch",        quantity: 10000,    unit: 60,
        fixed: "Printed as $599,500. 10,000 × $60 is $600,000." },
      { name: "Grain drill",           quantity: 1,        unit: 4188.10, repeat: false }
    ]},

    { name: "Equipment", items: [
      { name: "Harvester",                     quantity: 1,   unit: 43317.86, repeat: false },
      { name: "Cultivator",                    quantity: 1,   unit: 3652.00,  repeat: false },
      { name: "Tractor",                       quantity: 1,   unit: 39763.00, repeat: false },
      { name: "Compost bin (200 L)",           quantity: 1,   unit: 299.00,   repeat: false,
        fixed: "Printed with a unit price of $229 but costed at $299." },
      { name: "Tow-behind seed spreader (160 L)", quantity: 1, unit: 749.00,  repeat: false },
      { name: "Centre pivot irrigation",       quantity: 1,   unit: 50191.55, repeat: false },
      { name: "Water pump",                    quantity: 1,   unit: 3001.56,  repeat: false },
      { name: "Fences",                        quantity: 500, unit: 90.51,    repeat: false },
      { name: "Gates",                         quantity: 3,   unit: 88.00,    repeat: false },
      { name: "Solar panels",                  quantity: 60,  unit: 22000.00, repeat: false },
      { name: "Water storage tank",            quantity: 1,   unit: 22000.00, repeat: false },
      { name: "Soil moisture sensors",         quantity: 3,   unit: 1299.00,  repeat: false },
      { name: "Shed",                          quantity: 1,   unit: 20000.00, repeat: false },
      { name: "Water pipes (90 mm)",           quantity: 3,   unit: 100.00,   repeat: false },
      { name: "Valves",                        quantity: 25,  unit: 1.50,     repeat: false },
      { name: "Filters",                       quantity: 6,   unit: 1880.00,  repeat: false }
    ]},

    { name: "Labour", items: [
      { name: "International labourer", quantity: 60, unit: 132.20 },
      { name: "International labourer", quantity: 20, unit: 132.20 }
    ]},

    { name: "Water and approvals", items: [
      { name: "River water",         quantity: 4, unit: 400 },
      { name: "Dam water",           quantity: 4, unit: 270 },
      { name: "Water access licence", quantity: 1, unit: 960 },
      { name: "New pump approval",   quantity: 1, unit: 3001.56,  repeat: false },
      { name: "New dam approval",    quantity: 1, unit: 6605.85,  repeat: false }
    ]},

    { name: "Tax", items: [
      { name: "Tax", quantity: 1, unit: 40000 }
    ]}
  ],

  /* ---------------------------------------------------------------------
     Money coming in.
     --------------------------------------------------------------------- */
  income: [
    { name: "Barley crop (tonnes sold)", quantity: 1000, unit: 1000 },
    { name: "Tax return",                quantity: 1,    unit: 40000 }
  ]
};
