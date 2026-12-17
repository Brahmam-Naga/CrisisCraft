let selectedCategory = null;
let activeScenarios = [];
let currentScenario = null;
const categoryCards = document.querySelectorAll(".category-card");
const selectionMessage = document.getElementById("selection-message");
categoryCards.forEach(function(card)
{
    card.addEventListener("click",function(event)
{
    event.preventDefault();
    categoryCards.forEach(function(item)
{
    item.classList.remove("selected");
});
card.classList.add("selected");
selectedCategory = card.querySelector("h3").textContent.replace("Crisis","");
selectionMessage.textContent = "Selected Category:"+ selectedCategory;
console.log(selectedCategory); 


    });
});

const startButton = document.getElementById("start-simulation-btn");
startButton.addEventListener("click",function(event){
    event.preventDefault();
    if(selectedCategory === null)
    {
        selectionMessage.textContent = "Please select a category before starting the simulation";
        selectionMessage.style.color = "#ff6b6b";
        selectionMessage.scrollIntoView({
            behavior:"smooth",
            block:"center"
        });
        return;
    }
        document.querySelector(".hero").classList.add("hidden");
        document.querySelector(".about").classList.add("hidden");
        document.querySelector(".categories").classList.add("hidden");

        const simulationScreen = document.getElementById("simulation-screen");
        simulationScreen.classList.remove("hidden");
        activeScenarios = scenarios.filter(function(scenario){
            return scenario.category === selectedCategory;
        });
        renderScenarioNavigation();
        loadScenario(0);
        

        document.getElementById("simulation-category").textContent = selectedCategory;
        simulationScreen.scrollIntoView({
            behavior:"smooth",
            block:"start"
        });
        console.log("Simulation Started:",selectedCategory);
   
});

const decisionButton = document.getElementById("submit-decision");
let score = 0;
let decisionSubmitted = false;
decisionButton.addEventListener("click",function(){
    const selectedOption = document.querySelector('input[name="decision"]:checked');
    const feedback = document.getElementById("decision-feedback");
    if(selectedOption === null)
    {
        alert("Please select an option!");
        return;
    }
    if(decisionSubmitted)
    {
        alert("You have already submitted your decision");
        return;
    }
    const value = selectedOption.value;
    if(value === currentScenario.correctAnswer)
    {
        score += currentScenario.points;
        feedback.textContent = currentScenario.explanation + "  +"+currentScenario.points+" points";
    feedback.className = "feedback-success";
    }
    else
    {
        feedback.textContent = "Incorrect Decision! "+" The correct answer is "+currentScenario.correctAnswer + ". 0 points" ;
        feedback.className = "feedback-error";
    }
    document.getElementById("score").textContent = score;
    
    decisionSubmitted = true;
    decisionButton.disabled = true;
    const options = document.querySelectorAll('input[name="decision"]');
    options.forEach(function(option){
        option.disabled = true;
    });
        
});

function loadScenario(index)
{
    const scenario = activeScenarios[index];
    const counter = document.getElementById("scenario-counter");
    counter.textContent = String(index + 1).padStart(2,"0")+" / "+String(activeScenarios.length).padStart(2,"0");
    currentScenario = scenario;
    document.getElementById("scenario-title").textContent = scenario.title;
    document.getElementById("scenario-description").textContent = scenario.description;
    document.getElementById("scenario-question").textContent = scenario.question;
    document.getElementById("simulation-category").textContent = scenario.category;
    const optionsContainer = document.getElementById("decision-options");
    optionsContainer.innerHTML = "";
    scenario.options.forEach(function(option)
{
    const label = document.createElement("label");
    label.className = "decision-option";

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "decision";
    radio.value = option.value;

    const letter = document.createElement("span");
    letter.className = "option-letter";
    letter.textContent = option.value;

    const optionText = document.createElement("span");
    optionText.textContent = option.text;

    label.appendChild(radio);
    label.appendChild(letter);
    label.appendChild(optionText);

    optionsContainer.appendChild(label);
});
 console.log("Loaded scenario:", scenario.title);
 decisionSubmitted = false;
 decisionButton.disabled = false;
 const feedback = document.getElementById("decision-feedback");
 feedback.textContent = "";
 feedback.className = "";
 const options = document.querySelectorAll('input[name="decision"]');
 options.forEach(function(option){
    option.checked = false;
    option.disabled = false;
 });
 const navigationButtons = document.querySelectorAll(".scenario-nav-btn");
 navigationButtons.forEach(function(button){
    button.classList.remove("active");
 });
 const activeButton = document.querySelector(`.scenario-nav-btn[data-index="${index}"]`);
 if(activeButton)
 {
    activeButton.classList.add("active");
 }
}
function renderScenarioNavigation()
{
    const navigation = document.getElementById("scenario-navigation");
    navigation.innerText = "";
    activeScenarios.forEach(function(scenario,index){
        const button = document.createElement("button");
        button.className = "scenario-nav-btn";
        button.dataset.index = index;
        button.textContent = (index + 1) + ". " + scenario.title;
        button.addEventListener("click",function(){
            loadScenario(index);
        });
        navigation.appendChild(button);
    });
}

