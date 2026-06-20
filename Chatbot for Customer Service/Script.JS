function sendMessage(){

    let input = document.getElementById("userInput");
    let userText = input.value.toLowerCase();

    let chatbox = document.getElementById("chatbox");

    chatbox.innerHTML +=
    "<div class='user'>You: " + userText + "</div>";

    let botReply = "";

    if(userText.includes("hello") || userText.includes("hi")){
        botReply = "Hello! How can I help you today?";
    }
    else if(userText.includes("working hours")){
        botReply = "Our working hours are 9 AM to 6 PM.";
    }
    else if(userText.includes("contact")){
        botReply = "You can contact us at support@example.com";
    }
    else if(userText.includes("return policy")){
        botReply = "Products can be returned within 7 days.";
    }
    else if(userText.includes("order")){
        botReply = "Please provide your order ID.";
    }
    else{
        botReply = "Sorry, I don't understand your question.";
    }

    chatbox.innerHTML +=
    "<div class='bot'>Bot: " + botReply + "</div>";

    input.value = "";

    chatbox.scrollTop = chatbox.scrollHeight;
}
