let currentDraggedItem;

const tierInput = document.getElementById("tier");

const itemContainers = document.getElementsByClassName(`item-container`);

// const tierLists = document.querySelectorAll(`.tier-list`);

const submitBtn = document.getElementById("submit");

const imageform = document.getElementById("image-form");

for(const itemContainer of itemContainers){
    setUpItemContainerForDrag(itemContainer);
}

// tierLists.forEach(setupDropZoneInTierList);

imageform.addEventListener(`submit`,(event) => {
   event.preventDefault();
   console.log("form submitted");
   const imageItemInput = document.getElementById(`image-item`);
   if(tierInput.value === ``){
    alert(`Please enter a valid image url`);
    return;
   }
   const imageUrl = imageItemInput.value;
   createTierListItem(imageUrl);
   imageItemInput.value = ``;
});

submitBtn.addEventListener("click", (event) => {
    event.preventDefault(); //stops the default behaviour of the event
    // To get access of the element on which
    //  this event was fired
    const target = event.target;
    console.log(tierInput.value);
    if(tierInput.value === ""){
        alert(`Please enter a tier name`);
        return;
    }
    createTierList(tierInput.value);
    tierInput.value = " ";
})

function createTierList(tierListName) {
    const newTierList = document.createElement("div");

    newTierList.classList.add("tier-list");

    const heading = document.createElement("div");
    heading.classList.add(`heading`);

    const textcontainer = document.createElement(`div`);
    textcontainer.textContent = tierListName;

    heading.appendChild(textcontainer);

    const newTierListItems = document.createElement("div");
    newTierListItems.classList.add("tier-list-items");

    newTierList.appendChild(heading);
    newTierList.appendChild(newTierListItems);

    setupDropZoneInTierListItem(newTierListItems);

    const tierSection = document.getElementById("tier-list-section");
    tierSection.appendChild(newTierList);
}

function createTierListItem(imageUrl){
     const imageDiv = document.createElement("div");
     imageDiv.setAttribute(`draggable`,`true`);
     imageDiv.classList.add("item-container");

     setUpItemContainerForDrag(imageDiv);

     const img = document.createElement(`img`);
     img.src = imageUrl;

     imageDiv.appendChild(img);

     const nonTierSection = document.getElementById(`non-tier-section`);
     nonTierSection.appendChild(imageDiv);


}

function setUpItemContainerForDrag(itemContainer){
    itemContainer.addEventListener(`dragstart`, () => {
        console.log(event.target.parentNode)
        currentDraggedItem = event.target.parentNode;
    } );
  
    itemContainer.addEventListener(`dblclick`,(event)=>{
        const parentNode = event.target.parentNode;
        const nonTierSection = document.getElementById(`non-tier-section`);
        nonTierSection.appendChild(parentNode);
    });

}

function setupDropZoneInTierListItem(tierListItem){
    tierListItem.addEventListener(`drop`,(event)=>{
        event.preventDefault();  //stops the Default behaviour of the event
        //  which is to not allow drop
       
    });

    tierListItem.addEventListener("dragover", function(event){
        console.log("Dragged over a drop zone");
        // console.log(event.target);
        // event.target.appendChild(currentDraggedItem);
        console.log("event coming up", event);
        if(this !== currentDraggedItem.parentNode){
            this.appendChild(currentDraggedItem);
        }
    });
   
}