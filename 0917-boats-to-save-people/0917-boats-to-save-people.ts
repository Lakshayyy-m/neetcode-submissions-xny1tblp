function numRescueBoats(people: number[], limit: number): number {
    people.sort((a, b) => a - b)

    let left = 0
    let right = people.length - 1
    let numOfBoats = 0

    while (left <= right) {
        if (people[left] + people[right] <= limit) {
            left++
        }

        right--
        numOfBoats++
    }

    return numOfBoats
};

// would've been easier if the array were sorted. Could sort it but that would increase the complexity.

// easy n^2 ??, but don't wanna do that. 