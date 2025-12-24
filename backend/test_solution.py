"""
Unit Tests for Cheapest Flights Within K Stops Solution
"""

import unittest
from main import Solution


class TestCheapestFlights(unittest.TestCase):
    """Test cases for the cheapest flights problem."""

    def setUp(self):
        """Set up test fixtures."""
        self.solution = Solution()

    def test_example_1(self):
        """Test case 1: Route with 1 stop."""
        n = 4
        flights = [[0,1,100],[1,2,100],[2,0,100],[1,3,600],[2,3,200]]
        src = 0
        dst = 3
        k = 1
        expected = 700
        result = self.solution.findCheapestPrice(n, flights, src, dst, k)
        self.assertEqual(result, expected,
                        f"Expected {expected}, got {result}. Route: 0->1->3 costs 700")

    def test_example_2(self):
        """Test case 2: Direct route vs route with stops."""
        n = 3
        flights = [[0,1,100],[1,2,100],[0,2,500]]
        src = 0
        dst = 2
        k = 1
        expected = 200
        result = self.solution.findCheapestPrice(n, flights, src, dst, k)
        self.assertEqual(result, expected,
                        f"Expected {expected}, got {result}. Route: 0->1->2 costs 200")

    def test_example_3(self):
        """Test case 3: Direct route only (k=0)."""
        n = 3
        flights = [[0,1,100],[1,2,100],[0,2,500]]
        src = 0
        dst = 2
        k = 0
        expected = 500
        result = self.solution.findCheapestPrice(n, flights, src, dst, k)
        self.assertEqual(result, expected,
                        f"Expected {expected}, got {result}. Only direct route allowed")

    def test_no_route(self):
        """Test case 4: No route exists."""
        n = 3
        flights = [[0,1,100]]
        src = 0
        dst = 2
        k = 1
        expected = -1
        result = self.solution.findCheapestPrice(n, flights, src, dst, k)
        self.assertEqual(result, expected,
                        "Expected -1 when no route exists")

    def test_direct_route(self):
        """Test case 5: Direct route is cheapest."""
        n = 2
        flights = [[0,1,100]]
        src = 0
        dst = 1
        k = 0
        expected = 100
        result = self.solution.findCheapestPrice(n, flights, src, dst, k)
        self.assertEqual(result, expected,
                        "Expected 100 for direct route")

    def test_multiple_routes_same_cost(self):
        """Test case 6: Multiple routes with same cost."""
        n = 4
        flights = [[0,1,100],[1,3,100],[0,2,100],[2,3,100]]
        src = 0
        dst = 3
        k = 1
        expected = 200
        result = self.solution.findCheapestPrice(n, flights, src, dst, k)
        self.assertEqual(result, expected,
                        "Expected 200 for either route with 1 stop")

    def test_large_k(self):
        """Test case 7: K larger than necessary."""
        n = 3
        flights = [[0,1,100],[1,2,100]]
        src = 0
        dst = 2
        k = 5
        expected = 200
        result = self.solution.findCheapestPrice(n, flights, src, dst, k)
        self.assertEqual(result, expected,
                        "Expected 200 even with large k value")

    def test_circular_route(self):
        """Test case 8: Flights form a circle."""
        n = 3
        flights = [[0,1,100],[1,2,100],[2,0,100]]
        src = 0
        dst = 2
        k = 1
        expected = 200
        result = self.solution.findCheapestPrice(n, flights, src, dst, k)
        self.assertEqual(result, expected,
                        "Expected 200 for circular route")

    def test_expensive_direct_vs_cheaper_indirect(self):
        """Test case 9: Expensive direct route vs cheaper route with stops."""
        n = 4
        flights = [[0,1,1],[1,2,1],[2,3,1],[0,3,10]]
        src = 0
        dst = 3
        k = 2
        expected = 3
        result = self.solution.findCheapestPrice(n, flights, src, dst, k)
        self.assertEqual(result, expected,
                        "Expected 3 for cheaper indirect route")

    def test_single_city(self):
        """Test case 10: Source equals destination."""
        n = 1
        flights = []
        src = 0
        dst = 0
        k = 0
        expected = 0
        result = self.solution.findCheapestPrice(n, flights, src, dst, k)
        self.assertEqual(result, expected,
                        "Expected 0 when source equals destination")

    def test_no_stops_allowed_no_direct_flight(self):
        """Test case 11: No stops allowed but no direct flight exists."""
        n = 3
        flights = [[0,1,100],[1,2,100]]
        src = 0
        dst = 2
        k = 0
        expected = -1
        result = self.solution.findCheapestPrice(n, flights, src, dst, k)
        self.assertEqual(result, expected,
                        "Expected -1 when k=0 but no direct flight")

    def test_complex_graph(self):
        """Test case 12: More complex graph with multiple paths."""
        n = 5
        flights = [
            [0,1,100],[0,2,500],[1,2,100],[2,3,50],
            [1,3,200],[1,4,400],[3,4,100],[2,4,250]
        ]
        src = 0
        dst = 4
        k = 2
        # Route: 0->1->4 = 100+400 = 500 (1 stop)
        # Route: 0->1->3->4 = 100+200+100 = 400 (2 stops)
        expected = 400
        result = self.solution.findCheapestPrice(n, flights, src, dst, k)
        self.assertEqual(result, expected,
                        "Expected 400 for complex graph with 2 stops")


def run_tests():
    """Run all unit tests and display results."""
    # Create test suite
    suite = unittest.TestLoader().loadTestsFromTestCase(TestCheapestFlights)

    # Run tests with verbose output
    runner = unittest.TextTestRunner(verbosity=2)
    result = runner.run(suite)

    # Print summary
    print("\n" + "=" * 60)
    print("TEST SUMMARY")
    print("=" * 60)
    print(f"Tests Run: {result.testsRun}")
    print(f"Successes: {result.testsRun - len(result.failures) - len(result.errors)}")
    print(f"Failures: {len(result.failures)}")
    print(f"Errors: {len(result.errors)}")
    print("=" * 60)

    return result.wasSuccessful()


if __name__ == "__main__":
    success = run_tests()
    exit(0 if success else 1)
