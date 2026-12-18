// Run with the project FLA open. Creates reusable Library symbol placeholders.
var doc = fl.getDocumentDOM();
if (!doc) { alert("Open the project FLA first."); }
else {
  var lib = doc.library;
  var graphics = ["GFX_Larry_Orange", "GFX_X_Purple", "GFX_Policai_Blue", "GFX_Mary_Magenta", "GFX_Botswana_Flag"];
  var clips = ["MC_Balloon", "MC_Balloon_Pop", "MC_Character_Walk", "MC_Character_Reaction", "MC_Pop_Stars"];
  for (var i = 0; i < graphics.length; i++) lib.addNewItem("graphic", graphics[i]);
  for (var j = 0; j < clips.length; j++) lib.addNewItem("movie clip", clips[j]);
  fl.trace("Created symbol placeholders in the Library. Import the matching SVGs and place artwork inside each symbol.");
}
