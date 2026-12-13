// One shoot day = one object. Everything we build reads and writes this.
const emptySheet = {
  date: "",          // "2026-12-20"
  location: "",      // "Cubbon Park, Bengaluru"
  generalCall: "",   // "07:00"
  scenes: [],        // { id, number: "12", description: "Chase in the alley", time: "09:30" }
  cast: []           // { id, name: "Asha Rao", character: "Meera", call: "08:00" }
};

console.log(emptySheet);