// Opening views for the named places (controls, movement and feel piece).
//
// A place in the manifest is an OpenStreetMap point (a place node or the middle of a relation). Standing
// on that point can mean a parking lot, the middle of a lake or a lawn, so each place may name the view
// it opens on instead: a point on a mapped street centreline (data.streets, from OpenStreetMap) and a
// heading. These are camera choices, not records. Each was chosen by looking at the walk from the
// street named here; the test in walk.test.mjs checks that every view stands within a few feet of
// that street and within reach of its place. A place without a view stands on its nearest street.
//
// Interface: viewFor(key) -> {x, y, heading, portrait?, portraitTilt?, street} in local feet, headings clockwise
// from north (portrait: the heading on a screen taller than wide; portraitTilt: its look up, in degrees), or null.

export const VIEWS = {
  // High Street, west of the square, looking east along the shop fronts into the square. A portrait
  // screen is narrow and tall, so it turns toward the shop fronts on the right and looks level rather
  // than 5 degrees up, to fill the frame with the fronts instead of sky.
  "medford-square": {x: -1720, y: -224, heading: 108, portrait: 142, portraitTilt: 0, street: "High Street"},
  // Mystic Valley Parkway on the east shore, looking west over the Lower Mystic Lake.
  "mystic-lakes": {x: -11303, y: 5322, heading: 265, street: "Mystic Valley Parkway"},
  // College Avenue beside the campus, looking north up the avenue.
  "tufts": {x: -3462, y: -4731, heading: 20, street: "College Avenue"},
  // Fellsway West along the edge of the reservation, looking north.
  "the-fells": {x: 28, y: 10247, heading: 10, street: "Fellsway West"},
};

export function viewFor(key) {
  return (key && VIEWS[key]) || null;
}
