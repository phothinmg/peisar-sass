const assert = require("node:assert/strict");
const { mkdtemp, realpath, rm, writeFile } = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");
const { describe, it } = require("node:test");
const { compileSassFile, compileSassSource } = require("./peisar-sass");

describe("Sass compilation", () => {
  it("compiles SCSS source and returns a source map", async () => {
    const source = ".button { color: red; }\n";
    const result = await compileSassSource(source);
    const sourceMap = JSON.parse(result.sourceMap);

    assert.match(result.css, /\.button/);
    assert.match(result.css, /color: red;/);
    assert.equal(sourceMap.sources[0], "stdin");
    assert.equal(sourceMap.sourcesContent[0], source);
    assert.deepEqual(result.loadedFiles, []);
  });

  it("compiles indented Sass source when requested", async () => {
    const result = await compileSassSource(
      ".button\n  color: blue\n",
      { indented: true },
    );

    assert.match(result.css, /\.button/);
    assert.match(result.css, /color: blue;/);
  });

  it("infers syntax from .sass and .scss file extensions", async (t) => {
    const directory = await mkdtemp(path.join(os.tmpdir(), "peisar-sass-node-"));
    t.after(() => rm(directory, { recursive: true, force: true }));

    const files = [
      ["main.scss", ".button { color: red; }\n", "red"],
      ["main.sass", ".button\n  color: blue\n", "blue"],
    ];

    for (const [filename, source, color] of files) {
      const file = path.join(directory, filename);
      await writeFile(file, source);

      const result = await compileSassFile(file);

      assert.match(result.css, new RegExp(`color: ${color};`));
      assert.ok(
        result.loadedFiles.includes(path.toNamespacedPath(await realpath(file))),
      );
    }
  });
});
