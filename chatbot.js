let chatbotMsgList = ["Hi", "Hey", "Good Morning", "Good Evening", "How can I help you?", "Thank You"];

let chatContainerEle = document.getElementById("chatContainer");
let userInputEle = document.getElementById("userInput");

function sendMsgBtn() {
    let msgInput = userInputEle.value;

    let containerEle = document.createElement("div");
    containerEle.classList.add("msg-to-chatbot-container");
    chatContainerEle.appendChild(containerEle);

    let userMsgEle = document.createElement("span");
    userMsgEle.textContent = msgInput;
    userMsgEle.classList.add("msg-to-chatbot");
    containerEle.appendChild(userMsgEle);
    userInputEle.value = ""
    getReplyChatbot();

}

function getReplyChatbot() {
    let noOfChatbot = chatbotMsgList.length;
    let chatbotMsg = chatbotMsgList[Math.ceil(Math.random() * noOfChatbot) - 1];

    let msgContainerEle = document.createElement("div");
    msgContainerEle.classList.add("msg-from-chatbot-container");
    chatContainerEle.appendChild(msgContainerEle);

    let chatbotMsgEle = document.createElement("span");
    chatbotMsgEle.textContent = chatbotMsg;
    chatbotMsgEle.classList.add("msg-from-chatbot");
    msgContainerEle.appendChild(chatbotMsgEle);
}