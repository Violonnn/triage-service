# Triage Service

An AI-powered incident classification service that transforms unstructured incident reports into structured, validated data.

People describe emergencies differently, often using incomplete sentences, informal language, or a combination of languages. Triage Service explores how large language models (LLMs) can help organize this information for further assessment.

## How It Works

Consider the following incident report:

> "Naay baha sa Tungkil. Naay duha ka tawo nga na-trap sa balay."

The service processes the report and generates a structured response.

### Example Output

```json
{
  "type": "flood",
  "severity": "severe",
  "location": ["Tungkil"],
  "needsImmediateRescue": true
}
```

1. **Classification** — Identifies the incident type, severity, location, and potential need for immediate rescue.
2. **Validation** — Checks the generated response against a predefined schema.
3. **Error Handling** — Retries failed requests up to three total attempts before returning an error.

## Technology Stack

| Category | Technology |
| --- | --- |
| Language | JavaScript |
| Runtime | Node.js |
| AI Integration | Google Gemini API |
| Schema Validation | Zod |
| Testing | Vitest |

## Current Status

The project is under active development. The core classification, response validation, and retry mechanisms have been implemented.

Upcoming improvements include API endpoints, caching, rate limiting, and classification accuracy evaluation.

This project is experimental and requires further evaluation before use in real emergency operations.

## Development

<details>
<summary>Installation and Testing</summary>

### Install dependencies

```bash
npm install
```

### Environment configuration

Create a local `.env` file in the project root.

```env
GEMINI_API_KEY=your_api_key
MODEL=your_model_name
```

### Run a sample classification

```bash
node --env-file=.env tests/triage-test.js
```

### Run automated tests

```bash
npm test -- --run
```

</details>
