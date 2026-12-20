Copies of the 3D and scanner libraries, served from this site instead of outside CDNs.

- three-r128.min.js, OrbitControls-r128.js: three@0.128.0 from npm, unchanged.
- coco-ssd-2.2.3.min.js: @tensorflow-models/coco-ssd@2.2.3 from npm, unchanged.
- tf-4.22.0.min.js: @tensorflow/tfjs@4.22.0 from npm, with two string-eval fallbacks
  (`Function("r","regeneratorRuntime = r")` and `Function("return this")`) swapped for `globalThis`,
  so the page's content security policy can block eval.
