# CRIME RADAR

Crime Radar is a real-time crime mapping and reporting application built with React, Vite, Supabase, and the Google Maps API. It provides an intuitive, interactive platform designed to empower communities and law enforcement by tracking, reporting, and visualizing crime data in real-time. The system implements secure, role-based access to ensure data integrity and streamlined management for all users involved.

## Key Functionalities

- **Interactive Mapping:** Utilizes the Google Maps API to display crime markers dynamically on an interactive map, allowing users to visually understand crime hotspots in their areas.
- **Real-Time Crime Reporting:** Users can submit incidents as they happen, ensuring up-to-date awareness for the community.
- **Role-Based Access Control (RBAC):**
  - **Admins:** Have full administrative oversight to manage users, officials, and system configurations.
  - **Officials (Law Enforcement/Authorities):** Review pending crime reports to verify, approve, or reject them, ensuring only accurate information is publicly visible.
  - **Regular Users:** Can securely submit new crime reports and view a map of officially verified incidents.
- **Data Resilience:** Includes an integrated backup system to ensure the database can be fully restored at any time, adding an extra layer of data security.
