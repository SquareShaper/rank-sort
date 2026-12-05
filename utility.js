// Pick two random unique elements of array
function twoRandomElems(array) {
    if (array.length < 2) { // error message
        reportError("Tried to pick 2 elements from list smaller than 2!");
    }
    // Get a random index
    let firstIndex = Math.floor(Math.random() * array.length);
    // Get a random offset, upto length-1
    let offset = Math.floor(Math.random() * (array.length-1)) + 1;
    // Get the second value, making sure it wraps when greater than length
    let secondIndex = (firstIndex + offset) % array.length;
    return [array[firstIndex], array[secondIndex]]
}

// Get middle index of range (rounded down)
function middleIndex(min, max) {
    return Math.floor((max + min) / 2);
}