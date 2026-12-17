// Grant finder and application drafts
// The decision rules and invented sample data for this demo. No real customer data.
// decide(item, limit, seen) returns what happens to one item and why.
//   item  = one entry from samples
//   limit = the value of the slider on the page
//   seen  = an object kept for one run, used to spot repeats

const money = (n) => "$" + Math.round(n).toLocaleString("en-US");
const done = (out, why) => ({ result: "done", out, why });
const review = (out, why) => ({ result: "review", out, why });
const stop = (out, why) => ({ result: "stop", out, why });

const project = {
  title: "Grant finder and application drafts",
  technology: "LangGraph",
  steps: [
    "Find grants",
    "Pull the rules",
    "Check eligibility",
    "Check the deadline",
    "Draft sections",
    "Person reviews",
  ],
  setting: {
    label: "Skip if the deadline is closer than",
    min: 0,
    max: 45,
    step: 5,
    value: 15,
    unit: " days",
  },
};

const samples = [
  {
    id: "G-141",
    in: "STEM grant: nonprofits, any state, 40 days left",
    t: ["nonprofit"],
    st: "any",
    d: 40,
  },
  {
    id: "G-142",
    in: "Rural grant: nonprofits, Iowa only, 60 days left",
    t: ["nonprofit"],
    st: "Iowa",
    d: 60,
  },
  {
    id: "G-143",
    in: "Arts grant: nonprofits, Texas, 9 days left",
    t: ["nonprofit"],
    st: "TX",
    d: 9,
  },
  {
    id: "G-144",
    in: "Health grant: the notice is unclear on matching funds",
    t: ["nonprofit"],
    st: "TX",
    d: 50,
    un: 1,
  },
  {
    id: "G-145",
    in: "School grant: public schools only, 30 days left",
    t: ["school"],
    st: "any",
    d: 30,
  },
];

const decide = (r, k) => {
  if (!r.t.includes("nonprofit")) return stop("Not eligible", "Only open to: " + r.t.join(", "));
  if (r.st != "any" && r.st != "TX")
    return stop("Not eligible", "Only open in " + r.st + "; the sample applicant is in Texas");
  if (r.d < k) return review("Worth a rush?", r.d + " days left is under the " + k + " day limit");
  if (r.un)
    return review("Question for the funder drafted", "The rule is unclear, so it is not guessed");
  return done("Draft started", "Type, state and deadline all pass");
};

const run = (limit = project.setting.value) => {
  const seen = {};
  return samples.map((item) => ({ id: item.id, ...decide(item, limit, seen) }));
};

if (typeof module !== "undefined") module.exports = { project, samples, decide, run };
