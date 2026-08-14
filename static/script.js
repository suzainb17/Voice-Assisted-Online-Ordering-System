// Voice Speak Function
function speak(text) {

    const speech =
        new SpeechSynthesisUtterance(text);

    speech.lang = "en-US";

    window.speechSynthesis.speak(speech);
}

// Product Select
function selectProduct(productName) {

    document.getElementById("product").value =
        productName;

    alert(productName + " selected");

    speak("Your order is " + productName);
}

// Place Order
async function placeOrder() {

    const product_name =
        document.getElementById("product").value;

    const quantity =
        document.getElementById("quantity").value;

    const customer_name =
        document.getElementById("customer_name").value;

    const address =
        document.getElementById("address").value;

    // Validation
    if (
        product_name === "" ||
        quantity === "" ||
        customer_name === "" ||
        address === ""
    ) {

        alert("Please fill all details");

        speak("Please fill all details");

        return;
    }

    const response = await fetch("/place_order", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({

            product_name,
            quantity,
            customer_name,
            address
        })
    });

    const data = await response.json();

    document.getElementById("message").innerText =
        data.message;

    alert("Order placed successfully");

    speak("Order placed successfully");
}

// FINAL SMART VOICE ASSISTANT
function startVoiceAssistant() {

    // Browser Support
    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    if (!SpeechRecognition) {

        alert(
            "Use Google Chrome Browser"
        );

        return;
    }

    // Recognition Object
    const recognition =
        new SpeechRecognition();

    recognition.lang = "en-US";

    recognition.start();

    // Voice Start
    speak(
        "Listening to your order"
    );

    // Result
    recognition.onresult = function(event) {

        const text =
            event.results[0][0].transcript
            .toLowerCase();

        console.log(text);
        // MULTIPLE PRODUCT DETECTION

let products = [];

// BURGER
if (
    text.includes("burger") ||
    text.includes("hamburger")
) {

    products.push("Burger");
}

// PIZZA
if (
    text.includes("pizza")
) {

    products.push("Pizza");
}

// SANDWICH
if (
    text.includes("sandwich")
) {

    products.push("Sandwich");
}

// PASTA
if (
    text.includes("pasta")
) {

    products.push("Pasta");
}

// IF NOTHING FOUND
if (products.length === 0) {

    alert("Product not recognized");

    speak("Product not recognized");

    return;
}

// FINAL ORDER
let finalOrder =
    products.join(", ");

// AUTO FILL
document.getElementById("product").value =
    finalOrder;

document.getElementById("quantity").value =
    products.length;

// POPUP
alert(
    "Your order is " + finalOrder
);

// VOICE RESPONSE
speak(
    "Your order is " + finalOrder
);

// AUTO ORDER
setTimeout(() => {

    placeOrder();

}, 2000);
};

    // Error
    recognition.onerror = function(event) {

        console.log(event.error);

        alert(
            "Microphone error or permission denied"
        );

        speak(
            "Please allow microphone permission"
        );
    };
}
// ======================
// IMAGE SLIDER
// ======================

let sliderImages = [

    "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1200&auto=format&fit=crop",

    "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1200&auto=format&fit=crop",

    "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1200&auto=format&fit=crop",

    "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=1200&auto=format&fit=crop",

    "https://images.unsplash.com/photo-1576107232684-1279f390859f?q=80&w=1200&auto=format&fit=crop",
];

let currentSlide = 0;

setInterval(() => {

    currentSlide++;

    if (currentSlide >= sliderImages.length) {

        currentSlide = 0;
    }

    const slide =
        document.getElementById("slide");

    if (slide) {

        slide.src =
            sliderImages[currentSlide];
    }

}, 3000);