# Cheapest Flights Within K Stops - Solution

## Problem Statement

This project solves the LeetCode problem: [Cheapest Flights Within K Stops](https://leetcode.com/problems/cheapest-flights-within-k-stops/)

There are `n` cities connected by some number of flights. You are given an array `flights` where `flights[i] = [from, to, price]` indicates that there is a flight from city `from` to city `to` with cost `price`.

You are also given three integers `src`, `dst`, and `k`, return the cheapest price from `src` to `dst` with at most `k` stops. If there is no such route, return `-1`.

## Project Structure

```
backend/
├── main.py              # Main console application
├── test_solution.py     # Unit tests
├── input.json          # Sample test cases
├── CheapestFlights.pyproj  # Visual Studio project file
├── CheapestFlights.sln     # Visual Studio solution file
└── README.md           # This file
```

## Requirements

- Python 3.7 or higher
- Visual Studio 2019 or later (with Python development workload)

## How to Run

### Method 1: Using Visual Studio

1. Open `CheapestFlights.sln` in Visual Studio
2. Press F5 to run the application
3. The application will read test cases from `input.json` and display results in the console

### Method 2: Using Command Line

```bash
# Run the main application
python main.py

# Run with custom input file
python main.py custom_input.json

# Run unit tests
python test_solution.py
```

## Input Format

The application reads test cases from a JSON file. The format is:

```json
[
    {
        "n": 4,
        "flights": [[0,1,100],[1,2,100],[2,0,100],[1,3,600],[2,3,200]],
        "src": 0,
        "dst": 3,
        "k": 1
    }
]
```

Where:
- `n`: Number of cities (nodes)
- `flights`: List of [from_city, to_city, price]
- `src`: Source city
- `dst`: Destination city
- `k`: Maximum number of stops allowed

## Algorithm Explanation

The solution uses a modified Dijkstra's algorithm:

1. **Graph Representation**: Build an adjacency list from the flights array
2. **State Space**: Each state is represented as (cost, city, stops_used)
3. **Priority Queue**: Use a min-heap prioritized by cost
4. **Pruning**: Skip states that exceed k stops or have higher cost than previously visited
5. **Termination**: Return the cost when destination is reached

**Time Complexity**: O(n * k * log(n * k)) where n is the number of cities
**Space Complexity**: O(n * k) for storing visited states

## Test Cases

The project includes 12 comprehensive unit tests covering:

1. ✓ Route with 1 stop
2. ✓ Direct route vs route with stops
3. ✓ Direct route only (k=0)
4. ✓ No route exists
5. ✓ Direct route is cheapest
6. ✓ Multiple routes with same cost
7. ✓ K larger than necessary
8. ✓ Circular routes
9. ✓ Expensive direct vs cheaper indirect
10. ✓ Source equals destination
11. ✓ No stops allowed but no direct flight
12. ✓ Complex graph with multiple paths

## Sample Output

```
============================================================
Cheapest Flights Within K Stops - Solution
============================================================

Loading test cases from: input.json

============================================================
Test Case 1:
============================================================
Number of cities: 4
Flights: [[0,1,100],[1,2,100],[2,0,100],[1,3,600],[2,3,200]]
Source: 0
Destination: 3
Max stops (k): 1

************************************************************
RESULT: 700
************************************************************
Cheapest price: $700

============================================================
Processing complete!
============================================================
```

## Author

Solution for Axrail technical interview assessment.
