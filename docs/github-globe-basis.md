# Aero route globe — GitHub globe basis

Allen direction 2027-01-01: base the Aero touring globe on
https://github.com/globe documentation, without removing the original
Kova 3JS — the ClubBackground ring-and-gem stays authentic and untouched.
Only `src/components/RouteGlobe.tsx` (Aero touring) changed.

Source: GitHub Engineering, "How we built the GitHub globe"
(github.blog/engineering) — five layers in a three.js WebGL scene:

1. Halo — custom shader on the backside of a sphere.
2. Globe — lit sphere, no textures, four lights.
3. Earth's regions — about 12,000 five-sided circles, sampled by
   latitude/longitude bands (circumference x dot density) against a
   land mask (`visibilityForCoordinate`), rendered as one InstancedMesh.
   GitHub samples a small world-map PNG's alpha; Aero uses a compact
   continent-ellipse mask so no texture ships.
4. Blue spikes at locations (GitHub: open pull requests; Aero: airports).
5. Pink arcs between locations (GitHub: merged pull requests; Aero:
   via-Osaka Peach routes; honey = direct Tokyo, faint = watchlist).
   Cubic Bezier tubes, longer hops pulled to higher orbits, animated
   growth via `setDrawRange`, destination dot + expanding fading ring,
   easing stepping ~6% closer per frame.

Performance notes carried over: antialiasing off (halo hides the edge),
pixel ratio capped, fewer dot rows on small screens, reduced-motion
respected (full arcs, no spin).
