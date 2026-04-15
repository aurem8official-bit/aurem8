import requests
import sys
import json
from datetime import datetime

class AUREM8APITester:
    def __init__(self, base_url="https://lang-assist-2.preview.emergentagent.com/api"):
        self.base_url = base_url
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}"
        if headers is None:
            headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)

            success = response.status_code == expected_status
            
            result = {
                "test_name": name,
                "endpoint": endpoint,
                "method": method,
                "expected_status": expected_status,
                "actual_status": response.status_code,
                "success": success,
                "response_data": None,
                "error": None
            }

            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    result["response_data"] = response.json()
                    print(f"   Response: {json.dumps(result['response_data'], indent=2)[:200]}...")
                except:
                    result["response_data"] = response.text[:200]
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                try:
                    error_data = response.json()
                    result["error"] = error_data
                    print(f"   Error: {error_data}")
                except:
                    result["error"] = response.text
                    print(f"   Error: {response.text}")

            self.test_results.append(result)
            return success, result.get("response_data", {})

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            result = {
                "test_name": name,
                "endpoint": endpoint,
                "method": method,
                "expected_status": expected_status,
                "actual_status": "ERROR",
                "success": False,
                "response_data": None,
                "error": str(e)
            }
            self.test_results.append(result)
            return False, {}

    def test_health_check(self):
        """Test API health check"""
        return self.run_test("API Health Check", "GET", "", 200)

    def test_newsletter_subscription(self):
        """Test newsletter subscription"""
        test_email = f"test_{datetime.now().strftime('%H%M%S')}@aurem8test.com"
        success, response = self.run_test(
            "Newsletter Subscription",
            "POST",
            "newsletter",
            200,
            data={
                "email": test_email,
                "name": "Test User",
                "language": "en"
            }
        )
        return success, response

    def test_newsletter_duplicate(self):
        """Test duplicate newsletter subscription"""
        test_email = "duplicate@aurem8test.com"
        # First subscription
        self.run_test(
            "Newsletter First Subscription",
            "POST",
            "newsletter",
            200,
            data={
                "email": test_email,
                "name": "Test User",
                "language": "en"
            }
        )
        # Duplicate subscription
        return self.run_test(
            "Newsletter Duplicate Subscription",
            "POST",
            "newsletter",
            200,
            data={
                "email": test_email,
                "name": "Test User",
                "language": "en"
            }
        )

    def test_newsletter_count(self):
        """Test newsletter count endpoint"""
        return self.run_test("Newsletter Count", "GET", "newsletter/count", 200)

    def test_contact_form(self):
        """Test contact form submission"""
        return self.run_test(
            "Contact Form Submission",
            "POST",
            "contact",
            200,
            data={
                "name": "Test Contact",
                "email": f"contact_{datetime.now().strftime('%H%M%S')}@aurem8test.com",
                "message": "This is a test message from the automated testing system.",
                "language": "en"
            }
        )

    def test_blog_posts(self):
        """Test blog posts endpoint"""
        return self.run_test("Get Blog Posts", "GET", "blog", 200)

    def test_blog_post_detail(self):
        """Test individual blog post endpoint"""
        # First get the list of posts to get a valid slug
        success, posts_data = self.test_blog_posts()
        if success and posts_data and len(posts_data) > 0:
            first_post_slug = posts_data[0].get('slug')
            if first_post_slug:
                return self.run_test(
                    f"Get Blog Post Detail ({first_post_slug})",
                    "GET",
                    f"blog/{first_post_slug}",
                    200
                )
        
        # Fallback: test with a known slug from the seeded data
        return self.run_test(
            "Get Blog Post Detail (fallback)",
            "GET",
            "blog/digital-products-beginners-guide",
            200
        )

    def test_blog_post_not_found(self):
        """Test blog post not found"""
        return self.run_test(
            "Blog Post Not Found",
            "GET",
            "blog/non-existent-post",
            404
        )

    def test_language_support(self):
        """Test language support in newsletter and contact forms"""
        languages = ["en", "tr", "de"]
        all_passed = True
        
        for lang in languages:
            success, _ = self.run_test(
                f"Newsletter Subscription ({lang.upper()})",
                "POST",
                "newsletter",
                200,
                data={
                    "email": f"test_{lang}_{datetime.now().strftime('%H%M%S')}@aurem8test.com",
                    "name": f"Test User {lang.upper()}",
                    "language": lang
                }
            )
            if not success:
                all_passed = False
                
            success, _ = self.run_test(
                f"Contact Form ({lang.upper()})",
                "POST",
                "contact",
                200,
                data={
                    "name": f"Test Contact {lang.upper()}",
                    "email": f"contact_{lang}_{datetime.now().strftime('%H%M%S')}@aurem8test.com",
                    "message": f"Test message in {lang}",
                    "language": lang
                }
            )
            if not success:
                all_passed = False
        
        return all_passed

def main():
    print("🚀 Starting AUREM8 API Testing...")
    print("=" * 60)
    
    tester = AUREM8APITester()
    
    # Run all tests
    test_functions = [
        tester.test_health_check,
        tester.test_newsletter_subscription,
        tester.test_newsletter_duplicate,
        tester.test_newsletter_count,
        tester.test_contact_form,
        tester.test_blog_posts,
        tester.test_blog_post_detail,
        tester.test_blog_post_not_found,
        tester.test_language_support
    ]
    
    for test_func in test_functions:
        try:
            test_func()
        except Exception as e:
            print(f"❌ Test function {test_func.__name__} failed with error: {str(e)}")
    
    # Print summary
    print("\n" + "=" * 60)
    print("📊 TEST SUMMARY")
    print("=" * 60)
    print(f"Tests Run: {tester.tests_run}")
    print(f"Tests Passed: {tester.tests_passed}")
    print(f"Tests Failed: {tester.tests_run - tester.tests_passed}")
    print(f"Success Rate: {(tester.tests_passed / tester.tests_run * 100):.1f}%" if tester.tests_run > 0 else "0%")
    
    # Print failed tests
    failed_tests = [test for test in tester.test_results if not test["success"]]
    if failed_tests:
        print("\n❌ FAILED TESTS:")
        for test in failed_tests:
            print(f"  - {test['test_name']}: {test['method']} {test['endpoint']} (Expected: {test['expected_status']}, Got: {test['actual_status']})")
            if test.get('error'):
                print(f"    Error: {test['error']}")
    
    # Save detailed results
    with open('/app/test_reports/backend_api_test_results.json', 'w') as f:
        json.dump({
            "timestamp": datetime.now().isoformat(),
            "summary": {
                "tests_run": tester.tests_run,
                "tests_passed": tester.tests_passed,
                "tests_failed": tester.tests_run - tester.tests_passed,
                "success_rate": (tester.tests_passed / tester.tests_run * 100) if tester.tests_run > 0 else 0
            },
            "test_results": tester.test_results
        }, f, indent=2)
    
    print(f"\n📄 Detailed results saved to: /app/test_reports/backend_api_test_results.json")
    
    return 0 if tester.tests_passed == tester.tests_run else 1

if __name__ == "__main__":
    sys.exit(main())