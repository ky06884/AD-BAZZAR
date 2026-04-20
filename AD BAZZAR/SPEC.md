# AdBazzar - Advertising Marketplace Platform

## Project Overview
- **Project Name**: AdBazzar
- **Type**: Two-sided Marketplace Web Application
- **Core Functionality**: A platform where advertisers (hosters) can list and sell advertising slots, and influencers can discover, purchase, and promote these ads on their social media accounts.
- **Target Users**: 
  - **Advertisers/Hosters**: Businesses and brands wanting to promote their products through influencers
  - **Influencers**: Social media content creators looking for advertising opportunities to monetize their audience

## UI/UX Specification

### Layout Structure
- **Header**: Fixed navigation with logo, search bar, user menu
- **Hero Section**: Compelling headline with CTA buttons for both user types
- **Category Navigation**: Horizontal scrollable category chips
- **Featured Ads Grid**: Card-based layout for advertisement listings
- **How It Works Section**: Step-by-step process visualization
- **Stats/Social Proof**: Numbers showing platform success
- **Footer**: Links, newsletter signup, social media icons

### Responsive Breakpoints
- Mobile: < 768px (single column)
- Tablet: 768px - 1024px (2 columns)
- Desktop: > 1024px (3-4 columns)

### Visual Design

#### Color Palette
- **Primary**: #2874F0 (Flipkart Blue - trustworthy, professional)
- **Secondary**: #FB641B (Orange - energy, action)
- **Accent**: #FFFFFF (White)
- **Background**: #F1F3F8 (Light gray-blue)
- **Card Background**: #FFFFFF
- **Text Primary**: #1A1A1A
- **Text Secondary**: #666666
- **Success**: #26A541
- **Gradient**: linear-gradient(135deg, #2874F0 0%, #1A5AD4 100%)

#### Typography
- **Font Family**: 
  - Headings: 'Clash Display', sans-serif (bold, modern)
  - Body: 'Satoshi', sans-serif (clean, readable)
- **Font Sizes**:
  - Hero Title: 56px
  - Section Title: 36px
  - Card Title: 18px
  - Body: 15px
  - Small: 13px

#### Spacing System
- Base unit: 8px
- Section padding: 80px vertical
- Card padding: 20px
- Grid gap: 24px

#### Visual Effects
- Card hover: translateY(-8px), box-shadow expansion
- Buttons: Scale 1.02 on hover with shadow
- Smooth transitions: 0.3s ease
- Gradient overlays on hero
- Floating particles animation in hero

### Components

#### Navigation Bar
- Logo (left)
- Search bar with icon (center)
- User actions: Sign In, Cart, Profile (right)
- Sticky on scroll with background blur

#### Ad Listing Card
- Image/Preview area (16:9 ratio)
- Brand logo badge
- Ad title
- Platform icons (Instagram, YouTube, TikTok, etc.)
- Price tag
- Reach/Engagement stats
- "Promote Now" CTA button
- Save/Wishlist icon

#### Category Chips
- Horizontal scrollable
- Icon + label
- Active state with background fill
- Categories: Tech, Fashion, Food, Fitness, Travel, Gaming, Beauty, Business

#### User Type Toggle
- Switch between "I'm an Advertiser" / "I'm an Influencer"
- Animated toggle slider
- Changes hero messaging and CTAs

#### Modal Components
- Ad details modal
- Checkout/payment modal
- Profile setup modal

## Functionality Specification

### Core Features

1. **User Authentication System**
   - Sign up/Login forms (Advertiser vs Influencer)
   - User role selection
   - Profile management

2. **Ad Listings Marketplace**
   - Browse all ads with filters
   - Category filtering
   - Platform filtering (Instagram, YouTube, TikTok, Twitter)
   - Price range filtering
   - Search functionality

3. **Advertiser Dashboard (Hoster)**
   - Create new ad campaign
   - Set pricing, requirements, deliverables
   - Track performance metrics
   - Manage active promotions

4. **Influencer Dashboard (Customer)**
   - Saved/Wishlisted ads
   - Active promotions
   - Earnings tracker
   - Social media account linking

5. **Ad Details Page**
   - Full ad description
   - Brand information
   - Requirements checklist
   - Pricing breakdown
   - Sample content guidelines
   - Purchase/Apply button

6. **Search & Filter System**
   - Real-time search
   - Multi-filter combination
   - Sort by: Price, Popularity, Newest

### User Interactions & Flows

1. **Advertiser Flow**
   - Sign up → Create Profile → List Ad → Set Requirements → Publish → Monitor

2. **Influencer Flow**
   - Sign up → Browse Ads → Filter Search → View Details → Purchase → Promote → Earn

### Data Handling
- Local storage for user session
- Mock data for ad listings
- State management for filters and cart

### Edge Cases
- Empty search results
- No ads in category
- Form validation errors
- Cart empty state

## Acceptance Criteria

1. ✅ Homepage loads with hero, categories, and featured ads
2. ✅ User can toggle between Advertiser/Influencer view
3. ✅ All ad cards display with correct information
4. ✅ Category filtering works correctly
5. ✅ Search returns relevant results
6. ✅ Ad detail modal opens with full information
7. ✅ Responsive design works on all breakpoints
8. ✅ Animations are smooth and performant
9. ✅ All buttons and interactions work
10. ✅ Navigation is intuitive and clear

