# Optimization Approach

## What I've Implemented

### 1. Code Splitting with React.lazy()
I used `React.lazy()` in App.jsx to split the code for LeadsPage and CallLogsPage. This means these modules only load when you actually click on the respective tabs, not during the initial page load. 

This helps reduce the initial bundle size - the app loads faster because it's not downloading everything upfront. You can see this in action if you run `npm run build` and check the dist folder - you'll find multiple JS chunks instead of one big file.

### 2. Avoiding Unnecessary Re-renders

I wrapped a few components with `React.memo()` - specifically Navbar, Tabs, and CallLogsPage. These are components that don't need to re-render every time the parent component updates. They only re-render when their own props change.

For the LeadsPage, I used `useMemo()` to cache the filtered leads calculation. Without this, every time the component re-renders (even if the filter hasn't changed), it would re-run the filtering logic. Now it only recalculates when the leads or statusFilter actually change.

Similarly, I used `useCallback()` for the handleStatusChange function to keep its reference stable across re-renders. This prevents child components from re-rendering unnecessarily.

### 3. Context Structure

I split the state management into separate contexts - one for tenant and one for role. This way, if only the role changes, components that only care about the tenant won't re-render. It's a small thing but helps keep renders minimal.

### 4. Suspense Fallback

The lazy-loaded components are wrapped in a Suspense boundary with the LoadingSpinner component as fallback. So users see a loading indicator while the code chunk downloads instead of a blank screen.

---

## Future Improvements (Not Done Yet)

### 1. Virtual Scrolling
Right now the app renders all leads/calls at once in the table. This works fine for our current dataset (5-10 items per tenant), but if the list grows to hundreds or thousands of records, it'll start lagging.

Virtual scrolling is a technique where you only render the rows that are actually visible on screen. There's a library called `react-window` that handles this. Basically, it'll make the app feel smooth even with 10,000+ records.

I didn't implement this because our current dataset is small and it would be over-engineering at this stage.

### 2. Debouncing Search/Filters
If we add a real-time search bar in the future, we'd need debouncing. Without it, the filter function would run on every single keystroke, which gets expensive fast.

Debouncing delays the filter execution until the user stops typing for a moment (usually 300ms). So instead of filtering 100 times while someone types "John", it only filters once after they finish.

### 3. React Query for API Calls
Currently using mock data, so no API calls. When this connects to a real backend, React Query (or similar library) would be really helpful.

These libraries handle:
- Automatic caching (don't refetch data you already have)
- Background updates (refresh stale data automatically)
- Request deduplication (if two components request the same data, only one API call is made)
- Loading and error states

Without this, you'd need to manually write all that logic with useEffect and useState, which gets messy.

### 4. Bundle Analysis
Haven't analyzed the bundle size in detail yet. Vite provides a plugin called `vite-plugin-visualizer` that creates a visual treemap of your bundle. It shows which dependencies are taking up the most space.

This is useful when the build size gets large. You can identify heavy libraries and either replace them with lighter alternatives or lazy load them.

### 5. Performance Monitoring
For a production app, I'd add some performance tracking:
- Lighthouse audits (Chrome DevTools has this built in)
- Core Web Vitals tracking
- React DevTools Profiler to find slow components

Haven't done this yet since it's not needed for development. But before deploying, running a Lighthouse audit would be a good idea to catch any performance issues.

---

## When to Actually Use These

Here's my thinking on when each optimization becomes necessary:

**Code Splitting** - Already done. This is pretty much always beneficial.

**React.memo/useMemo/useCallback** - Already using where it makes sense. No need to over-optimize every single component.

**Virtual Scrolling** - Only if lists exceed 100-200 items. Our current data is nowhere near that.

**Debouncing** - Only needed if we add search inputs. Not relevant yet.

**React Query** - When connecting to real APIs. Essential for production but overkill for mock data.

**Bundle Analysis** - When the build size becomes noticeably large (500KB+). Worth checking before production deployment.

---

## Current Performance

The app feels pretty snappy right now:
- Initial load is fast (small bundle size)
- Switching tabs is instant (thanks to code splitting)
- Filtering leads is smooth (memoization helps)
- No noticeable lag or jank

For the current scope and dataset size, the optimizations I've implemented are sufficient. The additional techniques listed above are things I'd add as the app scales.

---

## Testing What I've Built

To see if the optimizations are working:

1. **Bundle size** - Run `npm run build` and check the dist/assets folder. You should see multiple JavaScript files (code splitting in action).

2. **Re-renders** - Open React DevTools, go to Profiler, record an interaction, and check the flame graph. Memoized components should show fewer renders.

3. **Network tab** - Open DevTools Network tab, refresh the page, click between tabs. You'll see additional JavaScript chunks load on demand.

The app doesn't need heavy performance optimization at this stage, but the foundation is solid for scaling up later.