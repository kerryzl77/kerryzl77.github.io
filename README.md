# kerryzl77.github.io

Zikai Liu's personal site: https://kerryzl77.github.io

- `_pages/` holds the home page, the writing list and two long articles. `_posts/` holds the articles written in Markdown.
- `_layouts/default.html` is every page. `_layouts/essay.html` adds the article title and contents list.
- `assets/css/site.css` is the only stylesheet. `assets/js/` has the theme switch, and the article contents list with Copy buttons.

## Run it locally

```bash
bundle install
bundle exec jekyll serve --config _config.yml
```

A push to `master` builds the site and deploys it to GitHub Pages.

To add an article, put a Markdown file in `_posts/` with `title`, `date`, `permalink` and `excerpt`, then add a line to `_pages/writing.html`.
