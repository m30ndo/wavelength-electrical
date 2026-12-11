/** Evergreen extras for each service page. Facts that change (prices, grants) live in the service text in the Hub. */
type Node = { icon: string; label: string; note: string };
export type Extras = {
  chips: string[];
  flowTitle: string;
  flow: Node[];
  rightFor: string[];
  included: [string, string][];
  insightCats: string[];
};

const STANDARD_INCLUDED: [string, string][] = [
  ["Free survey", "An engineer visits, measures up and talks it through."],
  ["Designed for your home", "An itemised quote with every part listed."],
  ["Fitted by our own team", "No subcontractors, ever."],
  ["Certified and registered", "Certificates, Building Regs and network operator paperwork done for you."],
  ["Handover and aftercare", "We show you the app and stay on hand afterwards."],
];

export const EXTRAS: Record<string, Extras> = {
  "solar-panels": {
    chips: ["MCS certified", "0% VAT until 31 March 2027", "Usually 1 to 2 days to fit"],
    flowTitle: "From your roof to your kettle",
    flow: [
      { icon: "solar", label: "Panels", note: "Turn daylight into electricity" },
      { icon: "wave", label: "Inverter", note: "Converts it to mains power" },
      { icon: "home", label: "Your home", note: "Uses it first, for free" },
      { icon: "battery", label: "Battery", note: "Stores spare for the evening" },
      { icon: "pound", label: "Export", note: "Paid for what's left over" },
    ],
    rightFor: ["A roof facing south, east or west", "Not heavily shaded for most of the day", "You plan to stay a few years", "You use power in the day, or want a battery", "You have, or want, a heat pump or EV"],
    included: STANDARD_INCLUDED,
    insightCats: ["Solar", "Grants & money", "Going electric", "Batteries"],
  },
  "battery-storage": {
    chips: ["0% VAT until 31 March 2027", "Can be added to existing solar", "Backup power options"],
    flowTitle: "Charge cheap, use later",
    flow: [
      { icon: "solar", label: "Daytime solar", note: "Surplus goes into the battery" },
      { icon: "calendar", label: "Cheap night rate", note: "Or charge off-peak from the grid" },
      { icon: "battery", label: "Battery", note: "Holds it until you need it" },
      { icon: "home", label: "Evening use", note: "Runs the house through the peak" },
      { icon: "shield", label: "Backup", note: "Keeps key circuits on in a cut" },
    ],
    rightFor: ["You have solar, or are getting it", "Most of your use is in the evening", "You're on, or will switch to, a smart tariff", "Power cuts are a worry", "You have an EV or heat pump"],
    included: STANDARD_INCLUDED,
    insightCats: ["Batteries", "Solar", "Grants & money"],
  },
  "ev-charging": {
    chips: ["Around 2p a mile off-peak", "Usually fitted in a day", "DNO paperwork done for you"],
    flowTitle: "Fill up while you sleep",
    flow: [
      { icon: "calendar", label: "Off-peak tariff", note: "Cheap overnight electricity" },
      { icon: "solar", label: "Or your solar", note: "Surplus straight into the car" },
      { icon: "ev", label: "Smart charger", note: "Charges at the cheapest times" },
      { icon: "home", label: "Your driveway", note: "Plug in, wake up full" },
    ],
    rightFor: ["You have off-street parking", "You drive an EV or plug-in hybrid, or soon will", "You want the cheapest overnight charging", "You'd like to charge from your own solar"],
    included: [
      ["Site survey", "Best spot, cable route and a consumer unit check."],
      ["Electrical upgrades", "A dedicated circuit or new board if needed."],
      ["The right charger", "Hypervolt, Ohme or myenergi, to suit you."],
      ["Installation", "By our own qualified electricians."],
      ["Commissioning and handover", "App, tariff, certificates and DNO approval."],
    ],
    insightCats: ["EV charging", "Going electric"],
  },
  "heat-pumps": {
    chips: ["£7,500 grant (£9,000 off oil or LPG)", "3 to 4 units of heat per unit of power", "0% VAT until 31 March 2027"],
    flowTitle: "Warmth from the outside air",
    flow: [
      { icon: "wave", label: "Outside air", note: "Holds heat, even in winter" },
      { icon: "heatpump", label: "Heat pump", note: "Concentrates it efficiently" },
      { icon: "thermostat", label: "Cylinder", note: "Stores your hot water" },
      { icon: "home", label: "Radiators", note: "Gentle, even warmth" },
    ],
    rightFor: ["Your boiler is ageing, or you're on oil or LPG", "Reasonable loft insulation, or you'll add it", "Space outside for the unit", "Room for a hot water cylinder", "You have, or want, solar"],
    included: [
      ["Heat loss survey", "Room by room, so it's sized properly."],
      ["System design", "Radiators and cylinder matched to the heat pump."],
      ["Grant handled", "The Boiler Upgrade Scheme comes off the quote."],
      ["Installation", "Electrics by us, with specialist heat pump partners."],
      ["Handover", "Controls set up and explained."],
    ],
    insightCats: ["Heat pumps", "Grants & money", "Going electric"],
  },
  electrical: {
    chips: ["NAPIT registered", "Fully insured", "Certificates on every job"],
    flowTitle: "Ready for the electric home",
    flow: [
      { icon: "shield", label: "Safety check", note: "Test what you have" },
      { icon: "hub", label: "Consumer unit", note: "Modern protection" },
      { icon: "bulb", label: "Circuits", note: "Lighting, power, heating" },
      { icon: "ev", label: "Future-ready", note: "Room for EV, solar, heat pump" },
    ],
    rightFor: ["Your fuse board is old or full", "You're planning an EV charger, battery or heat pump", "You need an EICR as a landlord or buyer", "Lights trip or sockets are scarce"],
    included: [
      ["Visit and quote", "Clear, fixed and itemised."],
      ["Careful work", "Floors protected, tidy making-good."],
      ["Testing", "Every circuit tested on completion."],
      ["Certificates", "And Building Regs notification where needed."],
    ],
    insightCats: ["Going electric"],
  },
};
