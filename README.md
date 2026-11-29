# Red Hope

**Connecting voluntary blood donors with patients and hospitals in Islamabad and Rawalpindi.**

| | |
| --- | --- |
| **Theme** | Blood donation network (Theme #36, Health & Fitness) |
| **Course** | Introduction to Information and Communication Technologies (CL1000), Fall 2026 |
| **Section / Group** | SE-E / Group 01 |
| **Live website** | https://haribsameen-svg.github.io/SE-E_Group01_RedHope/ |
| **Google Form (user feedback)** | https://docs.google.com/forms/d/e/1FAIpQLSf6plau1NicJ2Mp_-l0PeiqsZx9m9j5nLuHPNPVfFb1_7YROw/viewform |
| **Report** | [docs/Prototype_and_Feedback_Report.pdf](docs/Prototype_and_Feedback_Report.pdf) |

Red Hope helps people find compatible blood donors, blood banks and hospitals, post and track urgent blood requests, register as donors, join donation camps and volunteer, and learn about safe blood donation.

---

## Built with

- HTML5, CSS3 and vanilla JavaScript
- Bootstrap 5 (the only framework used)
- Built with AI assistance using **Antigravity CLI**; each member's session logs are in `docs/ai-logs/<roll-number>/`
- **AI image disclosure:** images on this website were generated using **Gemini** (full list in the report)

---

## Feature table

| Feature | Category | Page | Member |
| --- | --- | --- | --- |
| Donor cards generated from a JavaScript data array | Data & Display | Find a Donor | Muhammad Harib Sameen |
| Search donors by blood group and city with live filtering and a "No donors found" message | Logic & Calculation | Find a Donor | Muhammad Harib Sameen |
| Contact donor form with name, 11-digit phone and message validation | Forms & Input | Find a Donor | Muhammad Harib Sameen |
| Contact form in a Bootstrap modal with a success state | Interaction | Find a Donor | Muhammad Harib Sameen |
| "Open now" / "Closed" badge calculated from opening hours and the current time | Logic & Calculation | Blood Banks Directory | Muhammad Harib Sameen |
| Blood stock badges with a colour legend (High / OK / Low) | Data & Display | Blood Banks Directory | Muhammad Harib Sameen |
| Saved hospitals stored in localStorage (survive reload), with an empty-list message | State & Memory | Hospital Directory | Muhammad Harib Sameen |
| Search, 24/7 emergency filter and A–Z / Z–A sorting | Logic & Calculation | Hospital Directory | Muhammad Harib Sameen |
| Responsive cards, mobile filter toggle, Donors / Blood Banks / Hospitals tabs, labelled inputs and focus states | Responsive & Accessible | Find a Donor, Blood Banks, Hospitals | Muhammad Harib Sameen |
| Donor eligibility check from age, weight and last donation date | Logic & Calculation | Home | Hashir Rehan |
| Contact form with name, email, phone, blood group and message validation | Forms & Input | Contact Us | Hashir Rehan |
| Submitted inquiries saved in localStorage and shown as "Saved inquiries" | State & Memory | Contact Us | Hashir Rehan |
| FAQ accordion (Who can donate? Is it safe? How often can I donate?) | Interaction | About Us | Hashir Rehan |
| [CONFIRM: e.g. "Our Impact" numbers or FAQ generated from a JavaScript array] | Data & Display | [page] | Hashir Rehan |
| [CONFIRM: responsive / accessibility feature] | Responsive & Accessible | [page] | Hashir Rehan |
| Requests built from a JavaScript data array, shown as cards with colour-coded urgency badges (Urgent / Moderate / Normal) | Data & Display | Active Blood Requests | Muhammad Huzaifa |
| Blood request form with live validation of age, units and phone number, and past dates blocked | Forms & Input | Request Blood | Muhammad Huzaifa |
| Submitted requests saved in localStorage with a unique tracking ID (REQ-XXXXXX) | State & Memory | Request Blood | Muhammad Huzaifa |
| "Ready to Donate" coordination modal with one-click call and copy-phone buttons | Interaction | Blood Request Details | Muhammad Huzaifa |
| Live search and filtering of requests by blood group, city, patient or hospital name | Logic & Calculation | Active Blood Requests | Muhammad Huzaifa |
| Details page loads the right request from the URL (?id=REQ-XXXXXX) | Data & Display | Blood Request Details | Muhammad Huzaifa |
| [CONFIRM: responsive / accessibility feature] | Responsive & Accessible | [page] | Muhammad Huzaifa |
| Success stories generated from JavaScript data, filtered by story type and blood group with keyword search | Data & Display | Success Stories | Zainab Rana |
| Volunteer registration form validating name, email, Pakistani mobile number, age 18–65, city, role, availability and consent | Forms & Input | Worker Volunteer Registration | Zainab Rana |
| Campaigns and submitted stories saved in localStorage so they stay after a reload | State & Memory | Camps & Events, Success Stories | Zainab Rana |
| Interactive volunteer role cards, plus story submission and full-story modals | Interaction | Volunteer Registration, Success Stories | Zainab Rana |
| Donation camp directory with city/status filters and a slot-booking modal | Logic & Calculation | Camps & Events | Zainab Rana |
| [CONFIRM: responsive / accessibility feature] | Responsive & Accessible | [page] | Zainab Rana |
| [CONFIRM: e.g. myth/fact cards generated from a JavaScript array with category filter] | Data & Display | Myths and Facts | Zainab Adeel |
| [CONFIRM: e.g. eligibility check form] | Forms & Input | Why Donate Blood? | Zainab Adeel |
| [CONFIRM: what is saved in localStorage] | State & Memory | [page] | Zainab Adeel |
| [CONFIRM: e.g. "Test Your Knowledge" myth-or-fact quiz with progress bar] | Interaction | Myths and Facts | Zainab Adeel |
| [CONFIRM: e.g. blood group compatibility checker and quiz scoring] | Logic & Calculation | Blood Groups Information | Zainab Adeel |
| [CONFIRM: responsive / accessibility feature] | Responsive & Accessible | [page] | Zainab Adeel |
| Donor registration form with personal details, blood group, contact and city, validation and a confirmation message | Forms & Input | Donor Registration | Muhammad Faizan |
| [CONFIRM: e.g. donation history generated from a JavaScript array] | Data & Display | Donor Profile | Muhammad Faizan |
| [CONFIRM: e.g. registered donor saved in localStorage and shown on the profile] | State & Memory | Donor Registration, Donor Profile | Muhammad Faizan |
| [CONFIRM: e.g. availability toggle or contact donor option] | Interaction | Donor Profile | Muhammad Faizan |
| [CONFIRM: e.g. eligibility result calculated from the user's answers] | Logic & Calculation | Donor Eligibility | Muhammad Faizan |
| [CONFIRM: responsive / accessibility feature] | Responsive & Accessible | [page] | Muhammad Faizan |

Categories: Data & Display · Forms & Input · State & Memory · Interaction · Logic & Calculation · Responsive & Accessible.

---

## Contribution table

| Name | Roll Number | Pages Built | Features Built |
| --- | --- | --- | --- |
| Muhammad Harib Sameen | 26I-3256 | Find a Donor, Blood Banks Directory, Hospital Directory | Donor search and filters, contact modal with validation, open-now logic, stock legend, saved hospitals (localStorage), sorting. Also set up the repository and GitHub Pages, and built the shared header, footer and css/style.css |
| Hashir Rehan | 26I-3261 | Home, About Us, Contact Us | Eligibility checker, FAQ accordion, impact section, contact form with validation and saved inquiries |
| Muhammad Huzaifa | 26I-3229 | Request Blood, Active Blood Requests, Blood Request Details | Request form with validation, localStorage requests with tracking IDs, urgency cards, live search and filters, details page by URL ID, donor coordination modal |
| Zainab Rana | 26I-3220 | Camps & Events, Success Stories, Worker Volunteer Registration | Camp directory with filters and slot booking, volunteer role cards and validated registration form, filterable success stories with submission and detail modals |
| Zainab Adeel | 26I-3233 | Why Donate Blood?, Blood Groups Information, Myths and Facts | [CONFIRM: features] |
| Muhammad Faizan | 26I-3236 | Donor Registration, Donor Profile, Donor Eligibility | Donor registration form with validation and confirmation, donor profile with blood group, contact details, donation history and availability, eligibility criteria and restrictions |

---

## Repository structure

```
index.html              Home page
pages/                  All other pages
css/                    Shared style.css and each member's page styles
js/                     JavaScript for each page and shared data
images/                 Logo and website images
docs/
  Prototype_and_Feedback_Report.pdf
  prototype-photos/     Each member with their prototype charts
  feedback-photos/      Feedback session photos
  ai-logs/<roll-no>/    Antigravity CLI session logs
```

## Run locally

Clone the repository and open `index.html` in a browser. No build step is needed.
