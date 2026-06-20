export const manifest = {
  screens: {
    scr_hxtyby: { name: "Home", route: "/", position: { "x": 0, "y": 0 }, isDefaultRow: true },
    scr_axj58b: { name: "Products", route: "/products", position: { "x": 160, "y": 1820 } },
    scr_r17bzw: { name: "Repair Services", route: "/repair", position: { "x": 1560, "y": 1820 } },
    scr_7ruond: { name: "Trade-In", route: "/trade-in", position: { "x": 2960, "y": 1820 } },
    scr_myxopb: { name: "About", route: "/about", position: { "x": 160, "y": 3800 } },
    scr_b3nnuy: { name: "Contact", route: "/contact", position: { "x": 1560, "y": 3800 } },
    scr_vyjn6x: { name: "FAQ", route: "/faq", position: { "x": 2960, "y": 3800 } }
  },
  sections: {
    sec_0oab4j: { name: "Service Offerings", x: 0, y: 1600, width: 4320, height: 1180 },
    sec_5w5skw: { name: "Support & Information", x: 0, y: 3580, width: 4320, height: 1180 }
  },
  layers: [
  { kind: "screen", id: "scr_hxtyby" },
  { kind: "section", id: "sec_0oab4j", children: [
    { kind: "screen", id: "scr_axj58b" },
    { kind: "screen", id: "scr_r17bzw" },
    { kind: "screen", id: "scr_7ruond" }]
  },
  { kind: "section", id: "sec_5w5skw", children: [
    { kind: "screen", id: "scr_myxopb" },
    { kind: "screen", id: "scr_b3nnuy" },
    { kind: "screen", id: "scr_vyjn6x" }]
  }]

};