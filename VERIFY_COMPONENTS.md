# Verify Components Are Rendering

## What Should Be Visible

1. **Navigation Menu** - At the top of every page
   - Should show "Mend" logo on the left
   - Navigation links on the right
   - Different menu for logged in vs logged out users

2. **Footer with Disclaimer** - At the bottom of every page
   - 4-column layout with links
   - Disclaimer section in the middle
   - Copyright at the bottom

3. **Login Form** - Should work properly
   - Email and password fields
   - Sign in button
   - Error messages if login fails

## If Components Not Showing

1. **Check Browser Console**
   - Open DevTools (F12)
   - Look for React errors
   - Check for JavaScript errors

2. **Check Network Tab**
   - Verify all files are loading
   - Check for 404 errors
   - Verify API calls are working

3. **Hard Refresh**
   - Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows)
   - Clear browser cache

4. **Check Terminal**
   - Look for build errors
   - Check if dev server is running
   - Verify no compilation errors

## Components Location

- Navigation: `components/navigation/Navigation.tsx`
- Footer: `components/navigation/Footer.tsx`
- Layout: `app/layout.tsx` (includes both Navigation and Footer)

