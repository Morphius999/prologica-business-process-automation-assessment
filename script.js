const assessmentData = [
  {
    category: "Repetitive Manual Tasks",
    items: [
      "Identify tasks employees repeat every day or every week.",
      "List manual steps that follow the same rules each time.",
      "Document work that requires copying information between tools.",
      "Note tasks that regularly delay higher-value work."
    ]
  },
  {
    category: "Data Entry and Form Handling",
    items: [
      "List forms that require manual review or retyping.",
      "Identify places where data is entered more than once.",
      "Document common data entry errors or missing fields.",
      "Decide which form submissions should trigger follow-up actions."
    ]
  },
  {
    category: "Approvals and Internal Requests",
    items: [
      "List approval workflows for purchases, time off, or internal requests.",
      "Identify requests that get stuck waiting for the right person.",
      "Document approval rules that could be standardized.",
      "Decide which approvals need reminders or escalation."
    ]
  },
  {
    category: "Customer Communication",
    items: [
      "Identify customer messages that use the same response patterns.",
      "List follow-ups that should happen after inquiries or purchases.",
      "Document gaps where customer requests are missed or delayed.",
      "Decide which updates customers should receive automatically."
    ]
  },
  {
    category: "Employee Communication",
    items: [
      "List internal status updates that are sent manually.",
      "Identify handoffs between teams that need clearer notifications.",
      "Document recurring reminders sent through chat, email, or meetings.",
      "Decide where automated alerts could reduce follow-up chasing."
    ]
  },
  {
    category: "Reporting and Dashboards",
    items: [
      "List reports that are built manually from spreadsheets or exports.",
      "Identify metrics that leaders need more frequently.",
      "Document delays caused by waiting for updated reports.",
      "Decide which dashboards should refresh automatically."
    ]
  },
  {
    category: "File and Document Workflows",
    items: [
      "List documents that require manual naming, filing, or routing.",
      "Identify files that need approvals, signatures, or review steps.",
      "Document where teams lose track of document versions.",
      "Decide which document actions should trigger notifications."
    ]
  },
  {
    category: "CRM and Sales Operations",
    items: [
      "List sales tasks that depend on manual CRM updates.",
      "Identify leads or deals that need automatic assignment.",
      "Document follow-ups that should be triggered by pipeline changes.",
      "Decide which CRM activities should sync with other tools."
    ]
  },
  {
    category: "Accounting and Billing Handoffs",
    items: [
      "List handoffs between sales, operations, accounting, and billing.",
      "Identify invoices, payment reminders, or billing updates done manually.",
      "Document where financial data is copied between systems.",
      "Decide which billing events should notify staff or customers."
    ]
  },
  {
    category: "System Integrations",
    items: [
      "List business tools that do not currently share data.",
      "Identify systems that require manual exports or imports.",
      "Document duplicate records caused by disconnected tools.",
      "Decide which systems should exchange data automatically."
    ]
  }
];

const STORAGE_KEY = "prologicaBusinessProcessAutomationAssessment";

const assessmentEl = document.getElementById("assessment");
const progressPercentageEl = document.getElementById("progressPercentage");
const progressFillEl = document.getElementById("progressFill");
const opportunityLevelEl = document.getElementById("opportunityLevel");
const resetButton = document.getElementById("resetButton");

function getSavedState() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getItemId(categoryIndex, itemIndex) {
  return `automation-item-${categoryIndex}-${itemIndex}`;
}

function renderAssessment() {
  const savedState = getSavedState();

  assessmentData.forEach((group, categoryIndex) => {
    const card = document.createElement("article");
    card.className = "category-card";

    const heading = document.createElement("h2");
    heading.textContent = group.category;

    const list = document.createElement("ul");
    list.className = "assessment-items";

    group.items.forEach((item, itemIndex) => {
      const itemId = getItemId(categoryIndex, itemIndex);
      const listItem = document.createElement("li");
      listItem.className = "assessment-item";

      const label = document.createElement("label");
      label.setAttribute("for", itemId);

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.id = itemId;
      checkbox.checked = Boolean(savedState[itemId]);

      const labelText = document.createElement("span");
      labelText.textContent = item;

      label.append(checkbox, labelText);
      listItem.appendChild(label);
      list.appendChild(listItem);
    });

    card.append(heading, list);
    assessmentEl.appendChild(card);
  });
}

function updateProgress() {
  const checkboxes = Array.from(document.querySelectorAll('input[type="checkbox"]'));
  const checkedCount = checkboxes.filter((checkbox) => checkbox.checked).length;
  const percentage = checkboxes.length ? Math.round((checkedCount / checkboxes.length) * 100) : 0;

  progressPercentageEl.textContent = `${percentage}%`;
  progressFillEl.style.width = `${percentage}%`;

  opportunityLevelEl.classList.remove("opportunity-low", "opportunity-medium", "opportunity-high");

  if (percentage < 40) {
    opportunityLevelEl.textContent = "Low Automation Readiness";
    opportunityLevelEl.classList.add("opportunity-low");
  } else if (percentage < 70) {
    opportunityLevelEl.textContent = "Moderate Automation Opportunity";
    opportunityLevelEl.classList.add("opportunity-medium");
  } else {
    opportunityLevelEl.textContent = "Strong Automation Opportunity";
    opportunityLevelEl.classList.add("opportunity-high");
  }
}

function handleAssessmentChange(event) {
  if (event.target.type !== "checkbox") {
    return;
  }

  const savedState = getSavedState();
  savedState[event.target.id] = event.target.checked;
  saveState(savedState);
  updateProgress();
}

function resetAssessment() {
  localStorage.removeItem(STORAGE_KEY);
  document.querySelectorAll('input[type="checkbox"]').forEach((checkbox) => {
    checkbox.checked = false;
  });
  updateProgress();
}

renderAssessment();
updateProgress();

assessmentEl.addEventListener("change", handleAssessmentChange);
resetButton.addEventListener("click", resetAssessment);
