#  NewsHub — Next.js News Aggregator App  
*A modern, responsive news application powered by NewsAPI.org.*

---

##  Overview

NewsHub is a fully-featured news web application built using **Next.js (App Router)** and **TypeScript**.  
It fetches real-time news from NewsAPI.org including:

-  Top Headlines  
-  Category-wise News  
-  Search-Based Results  
-  Infinite Scroll for all pages  
-  Article Detail Page with Context and local Storage  
-  Secure backend proxy to hide the NewsAPI key  

It is built with a clean architecture suitable for production use and tech assessments.

---

##  Tech Stack

### **Frontend**
- Next.js 14+ (App Router)
- React 19
- TypeScript
- styled-components
- React Infinite Scroll Component

### **Backend / Proxy**
- Next.js API Route (`/api/news`)
- Axios Wrapper
- Environment Variables for API Key Security

### **Testing**
- Jest  
- React Testing Library  
- Jest DOM  
- Babel Jest  

##  Features

### **1️ Top Headlines with Infinite Scroll**
- Loads more articles automatically  
- Smooth, modern user experience  

### **2️ Category Pages**
- Each category has its own page  
- Displays category headline news  

### **3️ Search with Recent History**
- Saves user searches in localStorage  
- Shows past searches in dropdown  
- One-tap search repeat  

### **4️ Article Detail Page (Context-Based)**
- Clicking an article stores it in Context  
- Automatically persisted in localStorage  
- Detail page loads instantly without refetching  

### **5️ Custom Infinite Scroll Hook**
A reusable hook managing:
- Pagination  
- Merging new results  
- `hasMore` logic  

Works across:
- Home  
- Category  
- Search  

