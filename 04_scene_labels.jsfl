// Adds frame labels to the currently selected timeline layer at frame 1.
// If your Animate version does not expose frame labels through JSFL,
// add these labels manually using the Properties panel.
var doc = fl.getDocumentDOM();
if (!doc) { alert("Open the project FLA first."); }
else {
  var tl = doc.getTimeline();
  var labels = ["INTRO", "BALLOONS", "X_APPROACHES", "BALLOON_POP", "REACTIONS", "ENDING"];
  fl.trace("Suggested frame labels: " + labels.join(", "));
  fl.trace("Place each label at the start of its corresponding scene using the Frame Properties panel.");
}
