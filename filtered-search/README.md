# Filtered Search

Demonstrates schema-aware document uploads and filtered search using the Charcoal API. Products are uploaded with an explicit schema that marks fields as searchable or filterable, then queried using various filter operators.

## Filter Operators

| Operator | Description |
|---------------|-------------------------------|
| `$eq`         | Equal to                      |
| `$neq`        | Not equal to                  |
| `$gt`         | Greater than                  |
| `$gte`        | Greater than or equal to      |
| `$lt`         | Less than                     |
| `$lte`        | Less than or equal to         |
| `$in`         | Matches any value in a list   |
| `$not_in`     | Matches none of the values    |
| `$contains`   | Contains a substring          |
| `$contains_any` | Contains any of the substrings |
| `$and`        | All conditions must match     |
| `$or`         | Any condition must match      |

## Setup

```bash
cp .env.example .env
# Add your Charcoal API key to .env

pnpm install
pnpm run setup    # uploads products with schema
pnpm run search   # runs filtered search examples
```
