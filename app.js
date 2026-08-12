// ============================================
// SWASTHYASATHI AI - PROTOTYPE ENGINE
// ============================================


// --------------------------------------------
// DOM ELEMENTS
// --------------------------------------------

const userInput = document.getElementById("userInput");

const sendBtn = document.getElementById("sendBtn");

const messages = document.getElementById("messages");

const hero = document.getElementById("hero");

const chatContainer =
    document.getElementById("chatContainer");

const suggestions =
    document.getElementById("suggestions");

const languageBtn =
    document.getElementById("languageBtn");

const languageModal =
    document.getElementById("languageModal");

const closeLanguage =
    document.getElementById("closeLanguage");

const currentLanguage =
    document.getElementById("currentLanguage");

const detailModal =
    document.getElementById("detailModal");

const detailContent =
    document.getElementById("detailContent");

const closeDetail =
    document.getElementById("closeDetail");

const themeBtn =
    document.getElementById("themeBtn");

const toast =
    document.getElementById("toast");

const toastText =
    document.getElementById("toastText");


// --------------------------------------------
// STATE
// --------------------------------------------

let currentLang = "English";

let isProcessing = false;


// --------------------------------------------
// LANGUAGE
// --------------------------------------------

languageBtn.addEventListener("click", () => {

    languageModal.classList.remove("hidden");

});


closeLanguage.addEventListener("click", () => {

    languageModal.classList.add("hidden");

});


document.querySelectorAll(".language-option")
    .forEach(button => {

        button.addEventListener("click", () => {

            currentLang =
                button.dataset.lang;

            currentLanguage.textContent =
                currentLang;

            languageModal.classList.add("hidden");

            showToast(
                `Language changed to ${currentLang}`
            );

        });

    });


// --------------------------------------------
// THEME
// --------------------------------------------

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

});


// --------------------------------------------
// SEND MESSAGE
// --------------------------------------------

sendBtn.addEventListener("click", sendMessage);


userInput.addEventListener("keydown", event => {

    if (event.key === "Enter") {

        sendMessage();

    }

});


// --------------------------------------------
// SUGGESTIONS
// --------------------------------------------

document.querySelectorAll(".suggestion")
    .forEach(button => {

        button.addEventListener("click", () => {

            const question =
                button.dataset.question;

            userInput.value = question;

            sendMessage();

        });

    });


// --------------------------------------------
// SIDEBAR QUICK ACTIONS
// --------------------------------------------

document.getElementById("dengueBtn")
    .addEventListener("click", () => {

        userInput.value =
            "What are the common symptoms of dengue?";

        sendMessage();

    });


document.getElementById("vaccinationBtn")
    .addEventListener("click", () => {

        userInput.value =
            "Tell me about vaccination awareness.";

        sendMessage();

    });


document.getElementById("preventionBtn")
    .addEventListener("click", () => {

        userInput.value =
            "How can I prevent mosquito-borne diseases?";

        sendMessage();

    });


document.getElementById("newChatBtn")
    .addEventListener("click", resetChat);


// --------------------------------------------
// MAIN SEND FUNCTION
// --------------------------------------------

function sendMessage() {

    if (isProcessing) return;

    const text =
        userInput.value.trim();

    if (!text) {

        showToast("Please enter a question.");

        return;

    }


    isProcessing = true;

    // Switch from landing to chat mode

    hero.classList.add("compact");

    suggestions.classList.add("hidden");


    // Add user message

    addUserMessage(text);


    // Clear input

    userInput.value = "";


    // Scroll

    scrollToBottom();


    // Show processing

    showProcessing();


    // Simulate AI pipeline

    setTimeout(() => {

        const scenario =
            findScenario(text);

        removeProcessing();

        addAssistantResponse(
            scenario,
            text
        );

        isProcessing = false;

        scrollToBottom();

    }, 1500);

}


// --------------------------------------------
// FIND SCENARIO
// --------------------------------------------

function findScenario(text) {

    const normalized =
        text.toLowerCase();


    let bestScenario = null;

    let bestScore = 0;


    healthScenarios.forEach(scenario => {

        let score = 0;


        scenario.keywords.forEach(keyword => {

            if (
                normalized.includes(
                    keyword.toLowerCase()
                )
            ) {

                score++;

            }

        });


        if (score > bestScore) {

            bestScore = score;

            bestScenario = scenario;

        }

    });


    // Default safe response

    if (!bestScenario) {

        bestScenario = {

            title: "General health awareness",

            risk: "general",

            riskText: "General Awareness",

            icon: "🟢",

            answer:
                "I can provide general health-awareness information, but I do not have enough verified context to safely answer this specific question. Try asking about symptoms, prevention, vaccination or a public-health topic.",

            why: [
                "The question did not match a verified prototype scenario.",
                "The system avoids inventing medical information.",
                "More context or a verified source would be needed."
            ],

            sources: [

                {
                    name: "SwasthyaSathi Safety Engine",

                    title:
                        "Evidence-first fallback",

                    type:
                        "Prototype safety mechanism",

                    url:
                        "#"
                }

            ]

        };

    }


    return bestScenario;

}


// --------------------------------------------
// USER MESSAGE
// --------------------------------------------

function addUserMessage(text) {

    const message =
        document.createElement("div");

    message.className =
        "message user-message";


    message.innerHTML = `

        <div class="message-avatar user-avatar">
            You
        </div>

        <div class="message-body">

            <div class="message-name">
                You
            </div>

            <div class="bubble user-bubble">
                ${escapeHTML(text)}
            </div>

        </div>

    `;


    messages.appendChild(message);

}


// --------------------------------------------
// PROCESSING
// --------------------------------------------

function showProcessing() {

    const processing =
        document.createElement("div");

    processing.className =
        "message assistant-message";

    processing.id =
        "processingMessage";


    processing.innerHTML = `

        <div class="message-avatar ai-avatar">
            ✚
        </div>

        <div class="message-body">

            <div class="message-name">
                SwasthyaSathi AI
            </div>

            <div class="processing-card">

                <div class="processing-title">

                    <span class="ai-spinner"></span>

                    Analyzing safely...

                </div>

                <div class="pipeline">

                    <span>✓ Understanding</span>

                    <span>✓ Evidence check</span>

                    <span>✓ Safety check</span>

                    <span>○ Response</span>

                </div>

            </div>

        </div>

    `;


    messages.appendChild(processing);

    scrollToBottom();

}


// --------------------------------------------
// REMOVE PROCESSING
// --------------------------------------------

function removeProcessing() {

    const element =
        document.getElementById(
            "processingMessage"
        );

    if (element) {

        element.remove();

    }

}


// --------------------------------------------
// ASSISTANT RESPONSE
// --------------------------------------------

function addAssistantResponse(
    scenario,
    originalQuestion
) {

    const message =
        document.createElement("div");

    message.className =
        "message assistant-message";


    const riskClass =
        scenario.risk;


    message.innerHTML = `

        <div class="message-avatar ai-avatar">
            ✚
        </div>

        <div class="message-body">

            <div class="message-name">
                SwasthyaSathi AI
                <span class="verified-badge">
                    ✓ Verified flow
                </span>
            </div>


            <div class="answer-card">


                <!-- RISK -->

                <div class="
                    risk-banner
                    ${riskClass}
                ">

                    <span class="risk-icon">
                        ${scenario.icon}
                    </span>

                    <div>

                        <small>
                            SAFETY ASSESSMENT
                        </small>

                        <strong>
                            ${scenario.riskText}
                        </strong>

                    </div>

                </div>


                <!-- ANSWER -->

                <div class="answer-section">

                    <div class="answer-label">
                        GUIDANCE
                    </div>

                    <p>
                        ${scenario.answer}
                    </p>

                </div>


                <!-- ACTIONS -->

                <div class="answer-actions">

                    <button
                        class="outline-action"
                        onclick='showWhy(${JSON.stringify(
                            scenario
                        )})'
                    >
                        💡 Why this guidance?
                    </button>


                    <button
                        class="outline-action"
                        onclick='showSources(${JSON.stringify(
                            scenario
                        )})'
                    >
                        🔎 View evidence
                    </button>

                </div>


                <!-- DISCLAIMER -->

                <div class="mini-disclaimer">

                    <span>ⓘ</span>

                    This is health-awareness
                    guidance, not a diagnosis.

                </div>

            </div>

        </div>

    `;


    messages.appendChild(message);

}


// --------------------------------------------
// WHY THIS GUIDANCE
// --------------------------------------------

function showWhy(scenario) {

    const points =
        scenario.why
            .map(
                item =>
                    `<li>✓ ${item}</li>`
            )
            .join("");


    detailContent.innerHTML = `

        <div class="detail-header">

            <div class="detail-icon">
                💡
            </div>

            <div>

                <span>
                    EXPLAINABILITY
                </span>

                <h2>
                    Why this guidance?
                </h2>

            </div>

        </div>


        <div class="detail-question">

            <small>
                USER INPUT
            </small>

            <p>
                ${escapeHTML(
                    scenario.question ||
                    "Health-awareness query"
                )}
            </p>

        </div>


        <h3>
            What the system considered
        </h3>


        <ul class="reason-list">
            ${points}
        </ul>


        <div class="architecture-note">

            <strong>
                🧠 Safety-first architecture
            </strong>

            <p>
                The prototype separates
                understanding, evidence,
                safety assessment and response
                generation instead of treating
                the AI model as the final authority.
            </p>

        </div>

    `;


    detailModal.classList.remove("hidden");

}


// --------------------------------------------
// SOURCES
// --------------------------------------------

function showSources(scenario) {

    const sourceCards =
        scenario.sources
            .map(source => `

                <div class="source-card">

                    <div class="source-logo">
                        ${source.name
                            .includes("WHO")
                            ? "🌍"
                            : "🛡️"}
                    </div>

                    <div class="source-info">

                        <span>
                            ${source.type}
                        </span>

                        <strong>
                            ${source.title}
                        </strong>

                        <small>
                            ${source.name}
                        </small>

                    </div>

                    ${
                        source.url !== "#"
                        ?

                        `<a
                            href="${source.url}"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="source-link"
                        >
                            Open ↗
                        </a>`

                        :

                        `<span class="source-link disabled">
                            Internal
                        </span>`
                    }

                </div>

            `)
            .join("");


    detailContent.innerHTML = `

        <div class="detail-header">

            <div class="detail-icon">
                🔎
            </div>

            <div>

                <span>
                    EVIDENCE LAYER
                </span>

                <h2>
                    Sources used
                </h2>

            </div>

        </div>


        <div class="source-intro">

            <strong>
                Why show sources?
            </strong>

            <p>
                Health information should be
                traceable. In the full system,
                these sources will be retrieved
                through a verified knowledge base.
            </p>

        </div>


        <div class="sources-list">

            ${sourceCards}

        </div>

    `;


    detailModal.classList.remove("hidden");

}


// --------------------------------------------
// CLOSE DETAIL MODAL
// --------------------------------------------

closeDetail.addEventListener("click", () => {

    detailModal.classList.add("hidden");

});


// --------------------------------------------
// RESET CHAT
// --------------------------------------------

function resetChat() {

    messages.innerHTML = "";

    hero.classList.remove("compact");

    suggestions.classList.remove("hidden");

    userInput.value = "";

    showToast("New conversation started.");

}


// --------------------------------------------
// TOAST
// --------------------------------------------

function showToast(text) {

    toastText.textContent =
        text;

    toast.classList.remove("hidden");


    setTimeout(() => {

        toast.classList.add("hidden");

    }, 2500);

}


// --------------------------------------------
// SCROLL
// --------------------------------------------

function scrollToBottom() {

    setTimeout(() => {

        messages.scrollTop =
            messages.scrollHeight;

    }, 50);

}


// --------------------------------------------
// SECURITY: ESCAPE USER INPUT
// --------------------------------------------

function escapeHTML(text) {

    return text
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");

}


// --------------------------------------------
// VOICE DEMO
// --------------------------------------------

document.getElementById("voiceBtn")
    .addEventListener("click", () => {

        showToast(
            "Voice module will connect to STT in the next version."
        );

    });


// --------------------------------------------
// STARTUP
// --------------------------------------------

console.log(
    "SwasthyaSathi AI prototype initialized."
);