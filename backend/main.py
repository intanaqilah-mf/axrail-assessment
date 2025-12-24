"""
Cheapest Flights Within K Stops - Console Application
LeetCode Problem: https://leetcode.com/problems/cheapest-flights-within-k-stops/
"""

import json
import sys
from typing import List, Dict, Tuple
from collections import defaultdict, deque
import heapq


class Solution:
    def findCheapestPrice(self, n: int, flights: List[List[int]], src: int, dst: int, k: int) -> int:
        """
        Find the cheapest price from src to dst with at most k stops.

        Args:
            n: Number of cities (nodes)
            flights: List of [from, to, price]
            src: Source city
            dst: Destination city
            k: Maximum number of stops allowed

        Returns:
            Cheapest price, or -1 if no route exists
        """
        # Build adjacency list
        graph = defaultdict(list)
        for from_city, to_city, price in flights:
            graph[from_city].append((to_city, price))

        # Use Dijkstra's algorithm with modifications for k stops
        # State: (cost, city, stops_used)
        # We use a min-heap prioritized by cost
        pq = [(0, src, 0)]  # (cost, current_city, stops_used)

        # Track minimum cost to reach each (city, stops) state
        visited = {}

        while pq:
            cost, city, stops = heapq.heappop(pq)

            # If we reached destination, return the cost
            if city == dst:
                return cost

            # Skip if we've exceeded k stops
            if stops > k:
                continue

            # Skip if we've visited this state with lower cost
            if (city, stops) in visited and visited[(city, stops)] <= cost:
                continue

            visited[(city, stops)] = cost

            # Explore neighbors
            for next_city, price in graph[city]:
                new_cost = cost + price
                new_stops = stops + 1

                # Only add to queue if we haven't exceeded stops
                if new_stops <= k + 1:  # +1 because k is number of stops, not edges
                    heapq.heappush(pq, (new_cost, next_city, new_stops))

        return -1


def load_test_cases(filename: str) -> List[Dict]:
    """Load test cases from JSON file."""
    try:
        with open(filename, 'r') as f:
            data = json.load(f)
            return data if isinstance(data, list) else [data]
    except FileNotFoundError:
        print(f"Error: File '{filename}' not found.")
        sys.exit(1)
    except json.JSONDecodeError:
        print(f"Error: Invalid JSON in file '{filename}'.")
        sys.exit(1)


def main():
    """Main console application entry point."""
    # Default input file
    input_file = "input.json"

    # Allow custom input file from command line
    if len(sys.argv) > 1:
        input_file = sys.argv[1]

    print("=" * 60)
    print("Cheapest Flights Within K Stops - Solution")
    print("=" * 60)
    print(f"\nLoading test cases from: {input_file}\n")

    # Load test cases
    test_cases = load_test_cases(input_file)

    # Create solution instance
    solution = Solution()

    # Process each test case
    for i, test_case in enumerate(test_cases, 1):
        print(f"\n{'=' * 60}")
        print(f"Test Case {i}:")
        print(f"{'=' * 60}")

        try:
            n = test_case['n']
            flights = test_case['flights']
            src = test_case['src']
            dst = test_case['dst']
            k = test_case['k']

            print(f"Number of cities: {n}")
            print(f"Flights: {flights}")
            print(f"Source: {src}")
            print(f"Destination: {dst}")
            print(f"Max stops (k): {k}")

            # Find cheapest price
            result = solution.findCheapestPrice(n, flights, src, dst, k)

            print(f"\n{'*' * 60}")
            print(f"RESULT: {result}")
            print(f"{'*' * 60}")

            if result == -1:
                print("No valid route found within k stops.")
            else:
                print(f"Cheapest price: ${result}")

        except KeyError as e:
            print(f"Error: Missing required field {e} in test case {i}")
        except Exception as e:
            print(f"Error processing test case {i}: {e}")

    print(f"\n{'=' * 60}")
    print("Processing complete!")
    print(f"{'=' * 60}\n")


if __name__ == "__main__":
    main()
