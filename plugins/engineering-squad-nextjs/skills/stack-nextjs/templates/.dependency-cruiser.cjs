// Adapt folder aliases to the project layout; install dependency-cruiser with approval.
const feature = "(^|/)(?:src/)?features/[^/]+/";
module.exports = {
  forbidden: [
    { name: "no-circular", severity: "error", from: {}, to: { circular: true } },
    { name: "domain-independent", severity: "error",
      from: { path: feature + "domain/" },
      to: { path: feature + "(?:application|infrastructure|ui)/|(^|/)app/|node_modules/(?:react|react-native|expo[^/]*|next)(?:/|$)" } },
    { name: "application-no-concrete-adapters", severity: "error",
      from: { path: feature + "application/" },
      to: { path: feature + "(?:infrastructure|ui)/|(^|/)app/" } },
    { name: "ui-no-infrastructure", severity: "error",
      from: { path: feature + "ui/client/" },
      to: { path: feature + "infrastructure/" } },
    { name: "client-no-server", severity: "error",
      from: { path: feature + "ui/client/" },
      to: { path: feature + "(?:ui/server|application)/|(^|/)(?:src/)?server/" } }
  ],
  options: {
    exclude: "(^|/)(?:node_modules|\\.next|\\.expo|dist|coverage|android|ios)(?:/|$)",
    tsConfig: { fileName: "tsconfig.json" },
    doNotFollow: { path: "node_modules" }
  }
};
