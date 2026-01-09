const { SharpApiCoreService, SharpApiJobTypeEnum } = require('@sharpapi/sharpapi-node-core');

/**
 * Service for parsing resumes using SharpAPI.com
 */
class SharpApiParseResumeService extends SharpApiCoreService {
  /**
   * Parses a resume (CV) file from multiple formats (PDF/DOC/DOCX/TXT/RTF)
   * and returns an extensive JSON object of data points.
   *
   * An optional language parameter can also be provided (`English` value is set as the default one).
   *
   * @param {string} filePath - The path to the resume file.
   * @param {string|null} language - The language of the resume file. Defaults to 'English'.
   * @returns {Promise<string>} - The status URL.
   */
  async parseResume(filePath, language = null) {
    const data = {};
    if (language) {
      data.language = language;
    }
    const response = await this.makeRequest('POST', SharpApiJobTypeEnum.HR_PARSE_RESUME.url, data, filePath);
    return this.parseStatusUrl(response);
  }
}

module.exports = { SharpApiParseResumeService };