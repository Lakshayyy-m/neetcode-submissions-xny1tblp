function minRefuelStops(target: number, startFuel: number, stations: number[][]): number {
    const maxHeap = new MaxPriorityQueue<number>()
    let fuel = startFuel
    let i = 0
    let stops = 0
    while (fuel < target) {

        while (i <= stations.length - 1 && fuel >= stations[i][0]) {
            maxHeap.enqueue(stations[i][1])
            i++
        }
        if (maxHeap.size() === 0) {
            return -1
        }

        fuel += maxHeap.dequeue()
        stops++
    }

    return stops

};
