const inputField = document.getElementById("input-field");
const submitButton = document.getElementById("save-btn");
const saveTabUrlButton = document.getElementById("save-tab-url-btn");
const deleteButton = document.getElementById("delete-btn");
const outputDiv = document.getElementById("display-container");

let savedData = [];
const leadsFromLocalStorage = JSON.parse(localStorage.getItem("myLeads"));

if (leadsFromLocalStorage) {
  savedData = leadsFromLocalStorage;
  displaySavedData();
}

submitButton.addEventListener("click", () => {
  const userInput = inputField.value;
  if (userInput) {
    if (!savedData.includes(userInput)) {
      savedData.push(userInput);
      localStorage.setItem("myLeads", JSON.stringify(savedData));
      displaySavedData();
    }
    inputField.value = "";
  }
});

saveTabUrlButton.addEventListener("click", async () => {
  const currentTabUrl = await getCurrentTabUrl();
  if (currentTabUrl && !savedData.includes(currentTabUrl)) {
    savedData.push(currentTabUrl);
    localStorage.setItem("myLeads", JSON.stringify(savedData));
    displaySavedData();
  }
});

deleteButton.addEventListener("click", () => {
  localStorage.clear();
  savedData = [];
  displaySavedData();
});

function displaySavedData() {
  let listItems = "";
  for (let i = 0; i < savedData.length; i++) {
    listItems += `
            <li>
                <a target='_blank' href='${savedData[i]}'>
                    ${savedData[i]}
                </a>
                <button class='delete-item-btn' style="margin-left: 10px; color: red; cursor: pointer;">X</button>
            </li>
        `;
  }
  outputDiv.innerHTML = listItems;

  const deleteButtons = document.querySelectorAll(".delete-item-btn");
  deleteButtons.forEach((btn, index) => {
    btn.addEventListener("click", () => {
      deleteItem(index);
    });
  });
}

function deleteItem(index) {
  savedData.splice(index, 1);
  localStorage.setItem("myLeads", JSON.stringify(savedData));
  displaySavedData();
}

async function getCurrentTabUrl() {
  let queryOptions = { active: true, currentWindow: true };
  let [tab] = await chrome.tabs.query(queryOptions);
  return tab.url;
}
