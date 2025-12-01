// ChatGPT API Key and Base URL
const OPENAI_API_KEY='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';
const OPENAI_BASE_URL='https://openrouter.ai/api/v1/chat/completions';
// Selector
const $ = (selector) => document.querySelector(selector);
const htmlClassList = document.documentElement.classList;

export { OPENAI_API_KEY, OPENAI_BASE_URL, $, htmlClassList};