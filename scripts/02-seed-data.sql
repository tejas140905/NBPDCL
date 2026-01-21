-- Insert feedback categories
INSERT INTO feedback_categories (name_en, name_hi, description_en, description_hi) VALUES
('Power Outage', 'बिजली कटौती', 'Issues related to power cuts and outages', 'बिजली कटौती और आउटेज से संबंधित समस्याएं'),
('Billing Issues', 'बिलिंग समस्याएं', 'Problems with electricity bills and payments', 'बिजली के बिल और भुगतान की समस्याएं'),
('New Connection', 'नया कनेक्शन', 'Requests for new electricity connections', 'नए बिजली कनेक्शन के लिए अनुरोध'),
('Meter Issues', 'मीटर की समस्याएं', 'Problems with electricity meters', 'बिजली मीटर की समस्याएं'),
('Line Fault', 'लाइन फॉल्ट', 'Issues with power lines and infrastructure', 'पावर लाइन और इंफ्रास्ट्रक्चर की समस्याएं'),
('Customer Service', 'ग्राहक सेवा', 'General customer service inquiries', 'सामान्य ग्राहक सेवा पूछताछ'),
('Complaint', 'शिकायत', 'General complaints and grievances', 'सामान्य शिकायतें और समस्याएं'),
('Suggestion', 'सुझाव', 'Suggestions for service improvement', 'सेवा सुधार के लिए सुझाव');

-- Insert sample admin user
INSERT INTO users (email, password_hash, full_name, phone, role) VALUES
('admin@nbpdcl.gov.in', '$2b$10$example_hash', 'NBPDCL Administrator', '+91-9876543210', 'admin');

-- Insert sample analytics data for the last 7 days
INSERT INTO analytics (date, total_feedback, resolved_feedback, pending_feedback, high_priority, medium_priority, low_priority, avg_resolution_time) VALUES
(CURRENT_DATE - INTERVAL '6 days', 45, 38, 7, 8, 25, 12, 24.5),
(CURRENT_DATE - INTERVAL '5 days', 52, 41, 11, 12, 28, 12, 26.2),
(CURRENT_DATE - INTERVAL '4 days', 38, 35, 3, 6, 22, 10, 22.8),
(CURRENT_DATE - INTERVAL '3 days', 61, 48, 13, 15, 32, 14, 28.1),
(CURRENT_DATE - INTERVAL '2 days', 43, 39, 4, 9, 24, 10, 25.3),
(CURRENT_DATE - INTERVAL '1 day', 56, 42, 14, 11, 30, 15, 27.6),
(CURRENT_DATE, 29, 18, 11, 7, 16, 6, 23.4);
