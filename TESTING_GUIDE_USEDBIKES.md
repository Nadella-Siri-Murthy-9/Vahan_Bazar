# Testing Guide: UsedBikes.html Cart & Wishlist Functionality

## 🧪 Complete Testing Checklist

---

## ✅ Test 1: Add to Cart Functionality

### Steps:
1. Open `UsedBikes.html` in browser
2. Find any bike card
3. Click the **"🛒 Add to Cart"** button (blue button)

### Expected Results:
- ✅ Alert message: "🛒 Added [Bike Name] to Cart"
- ✅ Button changes to **"✔ Added"** with **green background**
- ✅ Page **stays on UsedBikes.html** (no redirect)
- ✅ Button state persists after page refresh

---

## ✅ Test 2: Remove from Cart Functionality

### Steps:
1. On a bike that's already in cart (green "✔ Added" button)
2. Click the **"✔ Added"** button

### Expected Results:
- ✅ Alert message: "🗑️ Removed [Bike Name] from Cart"
- ✅ Button changes back to **"🛒 Add to Cart"** with **blue background**
- ✅ Page **stays on UsedBikes.html** (no redirect)
- ✅ Button state persists after page refresh

---

## ✅ Test 3: Add to Wishlist Functionality

### Steps:
1. Find any bike card
2. Click the **"☆ Wishlist"** button (gray button)

### Expected Results:
- ✅ Alert message: "❤️ Added [Bike Name] to Wishlist"
- ✅ Button changes to **"★ Wishlisted"** with **gold background**
- ✅ Page **stays on UsedBikes.html** (no redirect)
- ✅ Button state persists after page refresh

---

## ✅ Test 4: Remove from Wishlist Functionality

### Steps:
1. On a bike that's already wishlisted (gold "★ Wishlisted" button)
2. Click the **"★ Wishlisted"** button

### Expected Results:
- ✅ Alert message: "❌ Removed [Bike Name] from Wishlist"
- ✅ Button changes back to **"☆ Wishlist"** with **gray background**
- ✅ Page **stays on UsedBikes.html** (no redirect)
- ✅ Button state persists after page refresh

---

## ✅ Test 5: Quick View Modal - Cart Button

### Steps:
1. Click **"👁️ Quick View"** button on any bike
2. Modal opens with bike details
3. Click **"🛒 Add to Cart"** button inside modal

### Expected Results:
- ✅ Alert message: "🛒 Added [Bike Name] to Cart"
- ✅ Modal closes automatically
- ✅ Main page button shows **"✔ Added"** with green background
- ✅ Page **stays on UsedBikes.html**

---

## ✅ Test 6: Quick View Modal - Wishlist Button

### Steps:
1. Click **"👁️ Quick View"** button on any bike
2. Modal opens with bike details
3. Click **"❤️ Add to Wishlist"** button inside modal

### Expected Results:
- ✅ Alert message: "❤️ Added [Bike Name] to Wishlist"
- ✅ Modal closes automatically
- ✅ Main page button shows **"★ Wishlisted"** with gold background
- ✅ Page **stays on UsedBikes.html**

---

## ✅ Test 7: Multiple Bikes

### Steps:
1. Add 3-5 different bikes to cart
2. Add 3-5 different bikes to wishlist
3. Refresh the page

### Expected Results:
- ✅ All cart buttons show **"✔ Added"** (green)
- ✅ All wishlist buttons show **"★ Wishlisted"** (gold)
- ✅ States persist after refresh
- ✅ No duplicates in localStorage

---

## ✅ Test 8: localStorage Verification

### Steps:
1. Open browser DevTools (F12)
2. Go to **Application** tab → **Local Storage**
3. Check for keys: `cartBikes` and `wishlistBikes`

### Expected Results:
- ✅ Key `cartBikes` exists with array of bike objects
- ✅ Key `wishlistBikes` exists with array of bike objects
- ✅ Each bike object contains: id, name, brand, price, etc.
- ✅ **NO keys named** `cart` or `wishlist` (old keys)

---

## ✅ Test 9: Cross-Page Compatibility (Bikes.html)

### Steps:
1. Open `Bikes.html` page
2. Add some bikes to cart and wishlist
3. Navigate to `UsedBikes.html`
4. Add some used bikes to cart and wishlist
5. Open browser DevTools → Local Storage

### Expected Results:
- ✅ Both pages use **same localStorage keys** (`cartBikes`, `wishlistBikes`)
- ✅ Items from both pages appear in same arrays
- ✅ No conflicts or data loss
- ✅ Cart.html shows bikes from BOTH pages
- ✅ Wishlist.html shows bikes from BOTH pages

---

## ✅ Test 10: Cart.html Integration

### Steps:
1. Add bikes from UsedBikes.html to cart
2. Navigate to `Cart.html`

### Expected Results:
- ✅ All bikes from UsedBikes.html appear in cart
- ✅ Bike details display correctly
- ✅ Images load properly
- ✅ Prices show correctly

---

## ✅ Test 11: Wishlist.html Integration

### Steps:
1. Add bikes from UsedBikes.html to wishlist
2. Navigate to `Wishlist.html`

### Expected Results:
- ✅ All bikes from UsedBikes.html appear in wishlist
- ✅ Bike details display correctly
- ✅ Images load properly
- ✅ Prices show correctly

---

## ✅ Test 12: Duplicate Prevention

### Steps:
1. Add a bike to cart
2. Try to add the same bike again (click "✔ Added" then click again)

### Expected Results:
- ✅ First click: Removes from cart
- ✅ Second click: Adds back to cart
- ✅ Toggle behavior works correctly
- ✅ No duplicate entries in localStorage

---

## ✅ Test 13: Search & Filter Persistence

### Steps:
1. Add some bikes to cart/wishlist
2. Use search bar to filter bikes
3. Use brand/fuel/category filters

### Expected Results:
- ✅ Button states remain correct after filtering
- ✅ Added bikes still show green "✔ Added"
- ✅ Wishlisted bikes still show gold "★ Wishlisted"
- ✅ Functionality works on filtered results

---

## ✅ Test 14: Page Refresh Persistence

### Steps:
1. Add multiple bikes to cart and wishlist
2. Press F5 to refresh page
3. Check button states

### Expected Results:
- ✅ All cart items still show "✔ Added" (green)
- ✅ All wishlist items still show "★ Wishlisted" (gold)
- ✅ Data persists in localStorage
- ✅ No data loss

---

## ✅ Test 15: Browser Compatibility

### Test on multiple browsers:
- Chrome
- Firefox
- Edge
- Safari (if available)

### Expected Results:
- ✅ Functionality works on all browsers
- ✅ Button styles display correctly
- ✅ localStorage works properly
- ✅ Alerts display correctly

---

## 🐛 Common Issues to Check

### Issue 1: Buttons Don't Change Color
**Check:**
- CSS classes `.added` and `.active` are applied
- Browser cache cleared
- CSS `!important` flags present

### Issue 2: Page Redirects After Adding
**Check:**
- Functions are `toggleCart()` and `toggleWishlist()` (not `addToCart()`)
- No `window.location.href` in toggle functions

### Issue 3: Button States Don't Persist
**Check:**
- localStorage keys are `cartBikes` and `wishlistBikes`
- `filterUsedBikes()` is called after toggle
- `displayUsedBikes()` checks localStorage state

### Issue 4: Items Not Showing in Cart.html
**Check:**
- localStorage key is `cartBikes` (not `cart`)
- Cart.html reads from `cartBikes`
- Bike objects have all required fields

---

## 📊 Test Results Template

| Test # | Test Name | Status | Notes |
|--------|-----------|--------|-------|
| 1 | Add to Cart | ⬜ | |
| 2 | Remove from Cart | ⬜ | |
| 3 | Add to Wishlist | ⬜ | |
| 4 | Remove from Wishlist | ⬜ | |
| 5 | Modal Cart Button | ⬜ | |
| 6 | Modal Wishlist Button | ⬜ | |
| 7 | Multiple Bikes | ⬜ | |
| 8 | localStorage Keys | ⬜ | |
| 9 | Cross-Page Compatibility | ⬜ | |
| 10 | Cart.html Integration | ⬜ | |
| 11 | Wishlist.html Integration | ⬜ | |
| 12 | Duplicate Prevention | ⬜ | |
| 13 | Filter Persistence | ⬜ | |
| 14 | Page Refresh | ⬜ | |
| 15 | Browser Compatibility | ⬜ | |

**Legend:** ⬜ Not Tested | ✅ Pass | ❌ Fail

---

## 🔧 Developer Tools Commands

### View Cart Data:
```javascript
JSON.parse(localStorage.getItem("cartBikes"))
```

### View Wishlist Data:
```javascript
JSON.parse(localStorage.getItem("wishlistBikes"))
```

### Clear Cart:
```javascript
localStorage.removeItem("cartBikes")
```

### Clear Wishlist:
```javascript
localStorage.removeItem("wishlistBikes")
```

### Clear All:
```javascript
localStorage.clear()
```

---

## ✅ Final Verification

After completing all tests, verify:

1. ✅ All 15 tests pass
2. ✅ No console errors in DevTools
3. ✅ localStorage uses correct keys
4. ✅ Button states are correct
5. ✅ No page redirects
6. ✅ Data persists across pages
7. ✅ Cart.html and Wishlist.html work correctly
8. ✅ User experience matches Bikes.html

---

**Status:** Ready for Production Testing
**Last Updated:** 2024
**Tested By:** _____________
**Date:** _____________