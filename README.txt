LANGUAGE TRANSLATION TOOL - PROJECT GUIDE

PROJECT NAME
Lingua - Language Translation Tool

PROJECT OVERVIEW
This is a responsive website that accepts text, lets the user choose source and target languages, sends the text to the MyMemory Translation API, and displays the translated result. It also includes copy, clear, language-swap, and text-to-speech features.

TECHNOLOGIES
- HTML5: page structure
- CSS3: layout, styling, and responsive design
- JavaScript: events, API request, response handling, copy, and speech
- MyMemory Translation API: translation service
- Browser: Google Chrome or Microsoft Edge

FILES
- index.html: website layout and controls
- style.css: website design
- script.js: translation API and interactive functions
- README.txt: this guide

HOW TO RUN
1. Download and extract the ZIP file.
2. Open the extracted folder.
3. Double-click index.html.
4. The project opens in your web browser.
5. Make sure your device has an internet connection because the translation API is online.
6. Enter a short sentence, choose the languages, and click Translate text.

EXAMPLE TEST
Source language: English
Target language: Hindi
Input: Hello, how are you?
Expected result: A Hindi translation of the sentence.
Note: Exact wording can vary depending on the translation service.

HOW THE API WORKS
1. JavaScript reads the input text and selected language codes.
2. It creates a request to:
   https://api.mymemory.translated.net/get
3. The request sends the text as q and the language pair as langpair.
4. The API returns JSON data.
5. JavaScript reads responseData.translatedText and displays it.

IMPORTANT API NOTES
- This project uses the MyMemory API for a beginner-friendly demonstration without an API key.
- The official API documentation states a maximum of 500 bytes for the q text parameter.
- Anonymous free use is limited (the official usage-limits page currently states 5,000 characters per day).
- API access, availability, language coverage, and limits are controlled by the API provider and may change.
- This is an internet-connected demo, not an offline translator.
- Do not enter confidential or sensitive text into a third-party translation service.
- If the API limit is reached or the service is unavailable, the website will show an error message.

PROJECT REQUIREMENTS COMPLETED
[✓] User interface to enter text
[✓] Source language selection
[✓] Target language selection
[✓] Translation API integration
[✓] Translated text displayed on screen
[✓] Copy translation
[✓] Text-to-speech
[✓] Responsive layout for mobile and desktop

TROUBLESHOOTING
- If translation does not work, check your internet connection.
- Try a shorter sentence.
- Check whether the API's free daily limit has been reached.
- Refresh the page and try again later.
- Open the browser developer console only if you are comfortable checking technical errors.

GOOGLE DRIVE SUBMISSION
1. Open https://drive.google.com/ and sign in.
2. Click + New.
3. Select New folder and name it Language Translation Tool - Internship Project.
4. Open the folder.
5. Click + New > File upload.
6. Select the ZIP file you downloaded and upload it.
7. Optionally upload screenshots of the running project and your project report into the same folder.
8. Wait until the upload finishes.
9. Right-click the uploaded ZIP or folder and choose Share.
10. Under General access, choose the access requested by your internship coordinator (for example, Restricted or Anyone with the link).
11. If link sharing is requested, select Viewer unless editing access is specifically required.
12. Click Copy link and submit that link through your internship portal or coordinator's instructions.

Before submitting, confirm that you have permission to share the link and that it opens for the intended reviewer.
