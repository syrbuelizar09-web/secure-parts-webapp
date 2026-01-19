from playwright.sync_api import sync_playwright, expect
import time

def verify_truckparts_ai():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # Give the server a moment to start
        time.sleep(10)

        try:
            # Navigate to the app
            page.goto("http://localhost:3000")

            # Wait for the page to load
            expect(page.get_by_role("heading", name="TruckParts AI")).to_be_visible()

            # Take a screenshot of the initial state (Chat)
            page.screenshot(path="verification/initial_chat.png")

            # Switch to VIN Lookup
            page.get_by_role("button", name="VIN Lookup").click()
            time.sleep(1)
            page.screenshot(path="verification/vin_lookup.png")

            # Switch to Manual Search
            page.get_by_role("button", name="Manual Search").click()
            time.sleep(1)
            page.screenshot(path="verification/manual_search.png")

            # Test Language Switcher
            page.get_by_role("button", name="ES").click()
            time.sleep(1)
            page.screenshot(path="verification/spanish_ui.png")

            print("Verification successful")

        except Exception as e:
            print(f"Verification failed: {e}")
            page.screenshot(path="verification/error.png")
        finally:
            browser.close()

if __name__ == "__main__":
    verify_truckparts_ai()
