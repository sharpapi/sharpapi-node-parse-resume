![SharpAPI GitHub cover](https://sharpapi.com/sharpapi-github-php-bg.jpg "SharpAPI Node.js Client")

# Resume/CV Parser API for Node.js

## 📄 Extract structured data from resumes — powered by SharpAPI AI.

[![npm version](https://img.shields.io/npm/v/@sharpapi/sharpapi-node-parse-resume.svg)](https://www.npmjs.com/package/@sharpapi/sharpapi-node-parse-resume)
[![License](https://img.shields.io/npm/l/@sharpapi/sharpapi-node-parse-resume.svg)](LICENSE)

**SharpAPI Resume Parser** extracts structured information from resume files. Automates candidate data extraction for ATS systems and recruitment workflows.

Learn more about the [Resume/CV Parsing API](https://sharpapi.com/en/catalog/ai/hr-tech/resume-cv-parsing) on SharpAPI.com.

Supported resume files - **11 file formats**: **DOC, DOCX, TXT, RTF, PDF, JPG, JPEG, JPE, PNG, TIFF, TIF**

And yes - it handles those **flattened PDFs** where the entire resume is just images instead of text.

---

## 📋 Table of Contents

1. [Requirements](#requirements)
2. [Installation](#installation)
3. [Usage](#usage)
4. [API Documentation](#api-documentation)
5. [Examples](#examples)
6. [Use Cases](#use-cases)
7. [API Endpoint](#api-endpoint)
8. [Error Handling](#error-handling)
9. [Related Packages](#related-packages)
10. [License](#license)

---

## Requirements

- Node.js >= 16.x
- npm or yarn

---

## Installation

### Step 1. Install the package via npm:

```bash
npm install @sharpapi/sharpapi-node-parse-resume
```

### Step 2. Get your API key

Visit [SharpAPI.com](https://sharpapi.com/) to get your API key.

---

## Usage

```javascript
const { SharpApiParseResumeService } = require('@sharpapi/sharpapi-node-parse-resume');

const apiKey = process.env.SHARP_API_KEY; // Store your API key in environment variables
const service = new SharpApiParseResumeService(apiKey);

const resumePath = './resume.pdf';
const language = 'English';

async function parseResume() {
  try {
    // Submit parsing job
    const statusUrl = await service.parseResume(resumePath, language);
    console.log('Job submitted. Status URL:', statusUrl);

    // Fetch results (polls automatically until complete)
    const result = await service.fetchResults(statusUrl);
    console.log('Parsed resume:', result.getResultJson());
  } catch (error) {
    console.error('Error:', error.message);
  }
}

parseResume();
```

---

## API Documentation

### Methods

**`parseResume(filePath, language = null)`**: `filePath` is the path to a resume file (formats above, max 100 MB); `language` is the optional output language.

This service accepts file uploads. Please refer to the [Postman Documentation](https://documenter.getpostman.com/view/31106842/2sBXVeGsaE) for detailed parameter specifications.

### Response Format

The API returns structured data extracted from the uploaded file. See the product page for example responses.

---

## Examples

### Basic Example

```javascript
const { SharpApiParseResumeService } = require('@sharpapi/sharpapi-node-parse-resume');

const service = new SharpApiParseResumeService(process.env.SHARP_API_KEY);

// Customize polling behavior if needed
service.apiJobStatusPollingWait = 180; // Wait up to 3 minutes (seconds)

// Use the service
// ... (implementation depends on specific service)
```

For more examples, visit the [Product Page](https://sharpapi.com/en/catalog/ai/hr-tech/resume-cv-parsing).

---

## Use Cases

- **ATS Integration**: Automatically populate applicant tracking systems
- **Resume Screening**: Quickly extract and compare candidate qualifications
- **Talent Databases**: Build searchable candidate databases
- **Recruitment Automation**: Streamline candidate data entry
- **Career Portals**: Enable easy resume uploads and parsing
- **Background Checks**: Extract information for verification processes

---

## API Endpoint

**POST** `/hr/parse_resume`

For detailed API specifications, refer to:
- [Postman Documentation](https://documenter.getpostman.com/view/31106842/2sBXVeGsaE)
- [Product Page](https://sharpapi.com/en/catalog/ai/hr-tech/resume-cv-parsing)

---

## Error Handling

API errors throw `SharpApiError` (from `@sharpapi/sharpapi-node-core`) with `statusCode` and `message`; a 402 (quota too low) also has `estimatedWords` and `remainingWords`. `fetchResults()` resolves for failed jobs too, so check `job.getStatus()`; it throws a 408 when polling times out.

---

## Related Packages

- [@sharpapi/sharpapi-node-resume-job-match-score](https://www.npmjs.com/package/@sharpapi/sharpapi-node-resume-job-match-score)
- [@sharpapi/sharpapi-node-job-description](https://www.npmjs.com/package/@sharpapi/sharpapi-node-job-description)
- [@sharpapi/sharpapi-node-related-skills](https://www.npmjs.com/package/@sharpapi/sharpapi-node-related-skills)

Related APIs on SharpAPI.com:

- [Resume/CV Job Match Score API](https://sharpapi.com/en/catalog/ai/hr-tech/resume-cv-job-match-score)
- [Related Skills Generator API](https://sharpapi.com/en/catalog/ai/hr-tech/related-skills-generator)
- [Job Description Generator API](https://sharpapi.com/en/catalog/ai/hr-tech/job-description-generator)

---

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

---

## Support

- **Documentation**: [SharpAPI.com Documentation](https://sharpapi.com/documentation)
- **Issues**: [GitHub Issues](https://github.com/sharpapi/sharpapi-node-parse-resume/issues)
- **Email**: contact@sharpapi.com

---

**Powered by [SharpAPI](https://sharpapi.com/) - AI-Powered API Workflow Automation**
