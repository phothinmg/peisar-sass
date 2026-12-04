use peisar_sass::{SassCompileOptions, compile_sass_source};

#[test]
fn compiles_both_scss_and_indented_sass_syntax() {
    let runtime = tokio::runtime::Builder::new_current_thread()
        .build()
        .expect("create Tokio runtime");

    let cases = [
        (".button { color: red; }\n", false),
        (".button\n  color: red\n", true),
    ];

    for (source, indented) in cases {
        let result = runtime
            .block_on(compile_sass_source(
                source.to_string(),
                Some(SassCompileOptions {
                    style: None,
                    load_paths: None,
                    indented: Some(indented),
                    source_map_include_sources: None,
                    source_map_url: None,
                }),
            ))
            .expect("compile Sass source");

        assert!(result.css.contains(".button"));
        assert!(result.css.contains("color: red;"));
    }
}
