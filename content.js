// Create a better UI for hints
function createHintModal() {
  const modal = document.createElement('div');
  modal.id = 'dsa-hint-modal';
  modal.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    display: none;
    z-index: 10000;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  `;

  const modalContent = document.createElement('div');
  modalContent.style.cssText = `
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: white;
    padding: 24px;
    border-radius: 12px;
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
    max-width: 500px;
    width: 90%;
    max-height: 80vh;
    overflow-y: auto;
  `;

  const header = document.createElement('div');
  header.style.cssText = `
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
    padding-bottom: 12px;
    border-bottom: 1px solid #e5e7eb;
  `;

  const title = document.createElement('h3');
  title.textContent = '💡 DSA Hint';
  title.style.cssText = `
    margin: 0;
    color: #1f2937;
    font-size: 18px;
    font-weight: 600;
  `;

  const closeBtn = document.createElement('button');
  closeBtn.textContent = '×';
  closeBtn.style.cssText = `
    background: none;
    border: none;
    font-size: 24px;
    cursor: pointer;
    color: #6b7280;
    padding: 0;
    width: 24px;
    height: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
  `;
  closeBtn.onclick = () => modal.style.display = 'none';

  const content = document.createElement('div');
  content.id = 'hint-content';
  content.style.cssText = `
    color: #374151;
    line-height: 1.6;
    font-size: 14px;
  `;

  header.appendChild(title);
  header.appendChild(closeBtn);
  modalContent.appendChild(header);
  modalContent.appendChild(content);
  modal.appendChild(modalContent);

  // Close modal when clicking outside
  modal.onclick = (e) => {
    if (e.target === modal) {
      modal.style.display = 'none';
    }
  };

  return modal;
}

// Inject hint button near the code editor
const hintButton = document.createElement("button");
hintButton.textContent = "💡 Get Hint";
hintButton.style.cssText = `
  position: fixed;
  right: 70px;
  top: 48px;
  z-index: 9999;
  background: #3b82f6;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: all 0.2s;
`;

hintButton.onmouseover = () => {
  hintButton.style.background = '#2563eb';
  hintButton.style.transform = 'translateY(-1px)';
};

hintButton.onmouseout = () => {
  hintButton.style.background = '#3b82f6';
  hintButton.style.transform = 'translateY(0)';
};

// Extracts question title and description from LeetCode
function getLeetCodeQuestion() {
  // Title selector based on actual LeetCode HTML structure
  const titleSelectors = [
    'a[href*="/problems/"]', // This matches the link you showed
    '[data-cy="question-title"]',
    'h1[data-cy="question-title"]',
    'h3[data-cy="question-title"]',
    'h4[data-cy="question-title"]',
    '.mr-2.text-label-1',
    '.text-title-large',
    'h1',
    'h2',
    'h3'
  ];
  
  let title = "";
  for (const selector of titleSelectors) {
    const titleElem = document.querySelector(selector);
    if (titleElem && titleElem.innerText.trim()) {
      // Clean up the title (remove numbering like "1. " from "1. Two Sum")
      title = titleElem.innerText.trim().replace(/^\d+\.\s*/, '');
      break;
    }
  }

  // Description selector based on actual LeetCode HTML structure
  const descSelectors = [
    '[data-track-load="description_content"]', // This is the exact selector from your HTML
    '.elfjS[data-track-load="description_content"]',
    '.content__u3I1.question-content__JfgR',
    '.description__24sA',
    '.question-content__JfgR',
    '.content__u3I1',
    '[data-cy="question-content"]',
    '.description',
    '.problem-description'
  ];
  
  let description = "";
  for (const selector of descSelectors) {
    const descElem = document.querySelector(selector);
    if (descElem && descElem.innerText.trim()) {
      description = descElem.innerText.trim();
      break;
    }
  }

  // Debug logging
  console.log('DSA Hint Bot - LeetCode Debug:', {
    title,
    description: description.substring(0, 100) + '...',
    url: window.location.href,
    titleFound: !!title,
    descriptionFound: !!description
  });

  return { title, description };
}

// Extracts question title and description from CodeForces
function getCodeForcesQuestion() {
  // Title: usually in h1 or h2 with class "title"
  const titleElem = document.querySelector('.title');
  const title = titleElem ? titleElem.innerText.trim() : "";

  // Description: usually in div with class "problem-statement"
  const descElem = document.querySelector('.problem-statement');
  const description = descElem ? descElem.innerText.trim() : "";

  return { title, description };
}

// Detect current platform and get question info
function getQuestionInfo() {
  const hostname = window.location.hostname;
  
  if (hostname.includes('leetcode.com')) {
    return getLeetCodeQuestion();
  } else if (hostname.includes('codeforces.com')) {
    return getCodeForcesQuestion();
  }
  
  return { title: "", description: "" };
}

async function generateHint(prompt) {
  return new Promise((resolve) => {
    chrome.runtime.sendMessage(
      { type: "GENERATE_HINT", problemStatement: prompt },
      (response) => {
        resolve(response);
      }
    );
  });
}

// Create and inject the modal
const modal = createHintModal();
document.body.appendChild(modal);

hintButton.addEventListener("click", async () => {
  const { title, description } = getQuestionInfo();
  
  // Show debug info in console
  console.log('DSA Hint Bot - Debug Info:', {
    title: title || 'NOT FOUND',
    description: description ? `${description.substring(0, 50)}...` : 'NOT FOUND',
    url: window.location.href,
    hostname: window.location.hostname
  });
  
  if (!title || !description) {
    const errorMsg = `Could not find question title or description.
    
Current page: ${window.location.href}
Title found: ${title ? 'Yes' : 'No'}
Description found: ${description ? 'Yes' : 'No'}

Please make sure you're on a LeetCode or CodeForces problem page and the page has fully loaded.`;
    
    alert(errorMsg);
    return;
  }

  // Show loading state
  const content = document.getElementById('hint-content');
  content.innerHTML = `
    <div style="text-align: center; padding: 20px;">
      <div style="display: inline-block; width: 20px; height: 20px; border: 2px solid #e5e7eb; border-top: 2px solid #3b82f6; border-radius: 50%; animation: spin 1s linear infinite;"></div>
      <p style="margin-top: 12px; color: #6b7280;">Generating hint...</p>
    </div>
    <style>
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    </style>
  `;
  
  modal.style.display = 'block';

  try {
    const prompt = `Title: ${title}\nDescription: ${description}\n\nProvide a conceptual hint for solving this problem.`;
    console.log('DSA Hint Bot - Sending request to background script...');
    const response = await generateHint(prompt);
    console.log('DSA Hint Bot - Received response from background:', response);
    
    if (response && response.error) {
      console.error('DSA Hint Bot - Background script returned error:', response.hint);
      content.innerHTML = `
        <div style="color: #dc2626; background: #fef2f2; padding: 12px; border-radius: 6px; border-left: 4px solid #dc2626;">
          <strong>Error:</strong> ${response.hint}
        </div>
      `;
    } else if (response && response.hint) {
      console.log('DSA Hint Bot - Successfully received hint');
      content.innerHTML = `
        <div style="background: #f0f9ff; padding: 16px; border-radius: 8px; border-left: 4px solid #3b82f6;">
          <p style="margin: 0; font-weight: 500; color: #1e40af; margin-bottom: 8px;">💡 Hint:</p>
          <p style="margin: 0; white-space: pre-wrap;">${response.hint}</p>
        </div>
      `;
    } else {
      console.error('DSA Hint Bot - Unexpected response format:', response);
      content.innerHTML = `
        <div style="color: #dc2626; background: #fef2f2; padding: 12px; border-radius: 6px; border-left: 4px solid #dc2626;">
          <strong>Error:</strong> Unexpected response format from background script.
        </div>
      `;
    }
  } catch (error) {
    console.error('DSA Hint Bot - Content script error:', error);
    content.innerHTML = `
      <div style="color: #dc2626; background: #fef2f2; padding: 12px; border-radius: 6px; border-left: 4px solid #dc2626;">
        <strong>Error:</strong> Failed to generate hint. Please try again. Error: ${error.message}
      </div>
    `;
  }
});

document.body.appendChild(hintButton);

// Create and style the "Get Test Cases" button
const testCasesButton = document.createElement("button");
testCasesButton.textContent = "🧪 Get Test Cases";
testCasesButton.style.cssText = `
  position: fixed;
  right: 180px;
  top: 48px;
  z-index: 9999;
  background: #10b981;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: all 0.2s;
`;

testCasesButton.onmouseover = () => {
  testCasesButton.style.background = '#059669';
  testCasesButton.style.transform = 'translateY(-1px)';
};

testCasesButton.onmouseout = () => {
  testCasesButton.style.background = '#10b981';
  testCasesButton.style.transform = 'translateY(0)';
};

document.body.appendChild(testCasesButton);

// ...existing code...

// --- Test Cases Modal ---
function createTestCasesModal() {
  const modal = document.createElement('div');
  modal.id = 'dsa-testcases-modal';
  modal.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    display: none;
    z-index: 10001;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  `;

  const modalContent = document.createElement('div');
  modalContent.style.cssText = `
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: white;
    padding: 24px;
    border-radius: 12px;
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
    max-width: 500px;
    width: 90%;
    max-height: 80vh;
    overflow-y: auto;
  `;

  const header = document.createElement('div');
  header.style.cssText = `
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
    padding-bottom: 12px;
    border-bottom: 1px solid #e5e7eb;
  `;

  const title = document.createElement('h3');
  title.textContent = '🧪 Test Cases';
  title.style.cssText = `
    margin: 0;
    color: #047857;
    font-size: 18px;
    font-weight: 600;
  `;

  const closeBtn = document.createElement('button');
  closeBtn.textContent = '×';
  closeBtn.style.cssText = `
    background: none;
    border: none;
    font-size: 24px;
    cursor: pointer;
    color: #6b7280;
    padding: 0;
    width: 24px;
    height: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
  `;
  closeBtn.onclick = () => modal.style.display = 'none';

  const content = document.createElement('div');
  content.id = 'testcases-content';
  content.style.cssText = `
    color: #374151;
    line-height: 1.6;
    font-size: 14px;
    white-space: pre-wrap;
    margin-bottom: 12px;
  `;

  const copyBtn = document.createElement('button');
  copyBtn.textContent = 'Copy All';
  copyBtn.style.cssText = `
    background: #10b981;
    color: white;
    border: none;
    padding: 6px 16px;
    border-radius: 6px;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    margin-top: 8px;
    float: right;
  `;
  copyBtn.onclick = () => {
    const text = content.textContent;
    navigator.clipboard.writeText(text);
    copyBtn.textContent = 'Copied!';
    setTimeout(() => (copyBtn.textContent = 'Copy All'), 1200);
  };

  header.appendChild(title);
  header.appendChild(closeBtn);
  modalContent.appendChild(header);
  modalContent.appendChild(content);
  modalContent.appendChild(copyBtn);
  modal.appendChild(modalContent);

  // Close modal when clicking outside
  modal.onclick = (e) => {
    if (e.target === modal) {
      modal.style.display = 'none';
    }
  };

  return modal;
}

async function generateTestCases(prompt) {
  return new Promise((resolve) => {
    chrome.runtime.sendMessage(
      { type: "GENERATE_TEST_CASES", problemStatement: prompt },
      (response) => {
        resolve(response);
      }
    );
  });
}

const testCasesModal = createTestCasesModal();
document.body.appendChild(testCasesModal);

testCasesButton.addEventListener("click", async () => {
  const { title, description } = getQuestionInfo();

  if (!title || !description) {
    alert("Could not find question title or description. Please make sure you're on a valid problem page.");
    return;
  }

  // Show loading state
  const content = document.getElementById('testcases-content');
  content.innerHTML = `
    <div style="text-align: center; padding: 20px;">
      <div style="display: inline-block; width: 20px; height: 20px; border: 2px solid #e5e7eb; border-top: 2px solid #10b981; border-radius: 50%; animation: spin 1s linear infinite;"></div>
      <p style="margin-top: 12px; color: #6b7280;">Generating test cases...</p>
    </div>
    <style>
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    </style>
  `;

  testCasesModal.style.display = 'block';

  try {
    const prompt = `Title: ${title}\nDescription: ${description}\n\nGenerate 5 diverse and challenging test cases in the correct input format for this problem. Only output the test cases, nothing else, in plain text.`;
    const response = await generateTestCases(prompt);

    if (response && response.error) {
      content.innerHTML = `
        <div style="color: #dc2626; background: #fef2f2; padding: 12px; border-radius: 6px; border-left: 4px solid #dc2626;">
          <strong>Error:</strong> ${response.testcases}
        </div>
      `;
    } else if (response && response.testcases) {
      content.textContent = response.testcases;
    } else {
      content.innerHTML = `
        <div style="color: #dc2626; background: #fef2f2; padding: 12px; border-radius: 6px; border-left: 4px solid #dc2626;">
          <strong>Error:</strong> Unexpected response format from background script.
        </div>
      `;
    }
  } catch (error) {
    content.innerHTML = `
      <div style="color: #dc2626; background: #fef2f2; padding: 12px; border-radius: 6px; border-left: 4px solid #dc2626;">
        <strong>Error:</strong> Failed to generate test cases. Please try again. Error: ${error.message}
      </div>
    `;
  }
});
// ...existing code...