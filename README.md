# knowledge.solotraveler.org

Jekyll static site for the **Solo Traveler Knowledge Base** (`knowledge.solotraveler.org`), matching the visual design system of `www.solotraveler.org`, `trips.solotraveler.org`, and `tools.solotraveler.org`.

## Local Development

```bash
bundle install
bundle exec jekyll serve
```

## Structure

- `_guides/`: Markdown playbooks with `Article` JSON-LD schema, auto-generated sidebar Table of Contents, and direct companion links to `tools.solotraveler.org`.
- `_data/glossary.json`: Structured solo travel glossary terms and Solo Traveler benchmarks.
- `topics/`: Topic-grouped playbook directory.
- `glossary/`: Searchable Solo Travel Glossary & Benchmarks page.
- `api/v1/knowledge.json`: JSON feed of all playbooks and glossary definitions.
