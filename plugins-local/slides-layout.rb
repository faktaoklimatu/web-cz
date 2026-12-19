# Layout "slides" (explainers as a slide deck) kept in web-cz rather than in
# web-core: the layout and its includes live in includes-local/slides/, which
# web-core reaches through its _includes/includes-local symlink.
Jekyll::Hooks.register :site, :post_read do |site|
  dir = site.in_source_dir("_includes", "includes-local", "slides")
  site.layouts["slides"] = Jekyll::Layout.new(site, dir, "layout.html")
  site.includes_load_paths << dir unless site.includes_load_paths.include?(dir)
end
