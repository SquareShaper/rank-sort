// List of unique objects to rank
let objects = ["Lohen", "Tighnari", "Sucrose", "Xiangling", "Diluc"];
let orderedObjects = [];

let leftIndex = 0;
let rightIndex = 1;

// The objects that are displayed
let leftObjectID = "leftObject";
let rightObjectID = "rightObject";
let leftObject = document.querySelector("#" + leftObjectID);
let rightObject = document.querySelector("#" + rightObjectID);
let comparingObject = leftObject;

let sortedList = document.querySelector("#sortedList");
let unsortedList = document.querySelector("#unsortedList");

leftObject.addEventListener("click", e => wins(leftObject));
rightObject.addEventListener("click", e => wins(rightObject));

function setupNewSearch() {
    // show the progress
    sortedList.innerHTML = orderedObjects;
    unsortedList.innerHTML = objects;

    // check if we're done
    if (objects.length <= 0) {
        console.log("finished ranking!");
        leftObject.innerHTML = "Done!";
        rightObject.innerHTML = "Done!";
        return;
    }

    // reset the indices
    leftIndex = 0;
    rightIndex = orderedObjects.length;
    leftObject.innerHTML = objects[0];
    updateComparisonButton();

}

function wins(winner) {
    if (objects.length <= 0) {
        return; // don't do anything if we click the buttons when done
    }

    // Narrow down the search, split search space in half
    if (winner === comparingObject) { // we're in the left half of our comparison array
        rightIndex = middleIndex(leftIndex, rightIndex); // update index, move to the left half
        updateComparisonButton();
    } else { // we're in the right half of our comparison array
        leftIndex = middleIndex(leftIndex, rightIndex) + 1; // update index, move to the right half
        updateComparisonButton();
    }
    if (leftIndex === rightIndex) { // we narrowed it down completely, stop searching
        indexFound(leftIndex);
    }
    console.log([leftIndex, rightIndex]);
}

function indexFound(index) {
    console.log("We hit index " + index);
    // save character
    let insertingCharacter = objects[0]; // grab first object, the one we were comparing with
    objects.splice(0, 1); // delete it from unsorted
    orderedObjects.splice(index, 0, insertingCharacter); // add to sorted
    setupNewSearch();
}

function updateComparisonButton() {
    rightObject.innerHTML = orderedObjects[middleIndex(leftIndex, rightIndex)];
}

// A list of 1 is always sorted/ranked
orderedObjects.push(objects.pop());

// Start the ranking
setupNewSearch();
