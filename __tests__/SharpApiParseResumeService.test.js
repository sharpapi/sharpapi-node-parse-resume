const { SharpApiParseResumeService } = require('../src');
const { version } = require('../package.json');

const STATUS_URL = 'https://sharpapi.com/api/v1/hr/parse_resume/job/status/abc';

describe('SharpApiParseResumeService', () => {
  let service;
  let makeRequest;

  beforeEach(() => {
    service = new SharpApiParseResumeService('test-api-key');
    makeRequest = jest.spyOn(service, 'makeRequest').mockResolvedValue({ data: { status_url: STATUS_URL } });
  });

  test('posts the file to /hr/parse_resume and returns the status URL', async () => {
    const statusUrl = await service.parseResume('/tmp/resume.pdf');

    expect(makeRequest).toHaveBeenCalledWith('POST', '/hr/parse_resume', {}, '/tmp/resume.pdf');
    expect(statusUrl).toBe(STATUS_URL);
  });

  test('sends the language when given', async () => {
    await service.parseResume('/tmp/resume.pdf', 'German');

    expect(makeRequest).toHaveBeenCalledWith('POST', '/hr/parse_resume', { language: 'German' }, '/tmp/resume.pdf');
  });

  test('sends the package version in the User-Agent', () => {
    expect(service.userAgent).toBe(`@sharpapi/sharpapi-node-parse-resume/${version}`);
  });
});
