// Налаштування Host Config (стилі)
const hostConfig = {
    fontFamily: "Segoe UI, sans-serif",
    containerStyles: {
        default: { backgroundColor: "#ffffff" }
    }
};

// Функція рендерингу
function renderCard(cardPayload) {
    if (typeof AdaptiveCards === 'undefined') {
        console.error("SDK не знайдено");
        return;
    }

    const adaptiveCard = new AdaptiveCards.AdaptiveCard();
    adaptiveCard.hostConfig = new AdaptiveCards.HostConfig(hostConfig);

    // Логіка обробки дій
    adaptiveCard.onExecuteAction = (action) => {
        if (action instanceof AdaptiveCards.SubmitAction) {
            handleAction(action.data);
        }
    };

    adaptiveCard.parse(cardPayload);
    const renderedCard = adaptiveCard.render();
    const container = document.getElementById('card-container');
    container.innerHTML = '';
    container.appendChild(renderedCard);
}

// Логіка обробки даних форми
function handleAction(data) {
    if (data.formType === "ticket_creation") {
        alert("Заявка від " + data.fullName + " створена!");
        loadPage('ticket_status.json');
    } else {
        alert("Дія: " + JSON.stringify(data));
    }
}

// Асинхронне завантаження сторінок
async function loadPage(fileName) {
    try {
        const response = await fetch(`data/${fileName}`);
        if (!response.ok) throw new Error("Файл не знайдено");
        const data = await response.json();
        renderCard(data);
    } catch (error) {
        console.error("Помилка:", error);
        document.getElementById('card-container').innerHTML = `Помилка завантаження ${fileName}`;
    }
}

// Стартова сторінка
window.onload = () => loadPage('home.json');